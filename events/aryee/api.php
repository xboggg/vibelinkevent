<?php
// Baby Aryee outdooring: replies, blessings and photos.
declare(strict_types=1);

const MAX = ['guest' => 1000, 'wish' => 1500, 'photo' => 300];
const MAX_WAITING_PHOTOS = 120;          // photos not yet approved, so nobody can fill the album with junk
const MAX_BODY = 3_000_000;
const HITS_PER_10_MIN = 300;             // per address; generous, because many phones share one network address

$config = is_file(__DIR__ . '/config.php') ? require __DIR__ . '/config.php' : [];
define('DATA', (string)($config['data'] ?? __DIR__ . '/data'));
define('KEY', (string)($config['key'] ?? ''));

function out(array $data, int $code = 200): never {
    http_response_code($code);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    header('X-Content-Type-Options: nosniff');
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_INVALID_UTF8_SUBSTITUTE);
    exit;
}
function fail(string $message, int $code = 400): never { out(['error' => $message], $code); }

function is_host(): bool {
    return strlen(KEY) >= 20 && hash_equals(KEY, (string)($_SERVER['HTTP_X_HOST_KEY'] ?? ''));
}
function text(mixed $v, int $max): string {
    if (!is_string($v)) return '';
    $v = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', $v) ?? '';
    return mb_substr(trim($v), 0, $max);
}
/** 024 000 0001, +233 24 000 0001 and 233240000001 all become +233240000001. Empty string if not a phone number. */
function phone(mixed $v): string {
    if (!is_string($v)) return '';
    $v = preg_replace('/[\s().-]/', '', $v) ?? '';
    $v = preg_replace('/^00/', '+', $v);
    $v = preg_replace('/^0(\d{9})$/', '+233$1', $v);
    $v = preg_replace('/^233(\d{9})$/', '+233$1', $v);
    $v = preg_replace('/^\+2330(\d{9})$/', '+233$1', $v);
    return preg_match('/^\+?\d{8,15}$/', $v) ? $v : '';
}

function read_list(string $name): array {
    $raw = is_file(DATA . "/$name.json") ? file_get_contents(DATA . "/$name.json") : '[]';
    $list = json_decode((string)$raw, true);
    if (!is_array($list)) fail('The list could not be read. Please tell the family.', 500);
    return $list;
}
/** Change one list while holding a lock, so two guests replying together never overwrite each other. */
function change(string $name, callable $edit): mixed {
    if (!is_dir(DATA) && !@mkdir(DATA, 0770, true) && !is_dir(DATA)) fail('Sorry, this could not be saved. Please try again.', 500);
    $lock = @fopen(DATA . "/$name.lock", 'c');
    if (!$lock || !flock($lock, LOCK_EX)) fail('Sorry, this could not be saved. Please try again.', 500);
    $list = read_list($name);
    $result = $edit($list);
    $body = json_encode(array_values($list), JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_THROW_ON_ERROR);
    $temp = DATA . "/$name.tmp";
    if (file_put_contents($temp, $body) !== strlen($body) || !rename($temp, DATA . "/$name.json")) {
        fail('Sorry, this could not be saved. Please try again.', 500);
    }
    flock($lock, LOCK_UN);
    return $result;
}
function slow_down(): void {
    $who = md5((string)($_SERVER['REMOTE_ADDR'] ?? ''));
    $hits = change('hits', function (array &$list) use ($who): int {
        $list = array_filter($list, fn($h) => $h['at'] > time() - 600);
        $list[] = ['who' => $who, 'at' => time()];
        return count(array_filter($list, fn($h) => $h['who'] === $who));
    });
    if ($hits > HITS_PER_10_MIN) fail('Too many messages just now. Please try again in a few minutes.', 429);
}
function body(): array {
    if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') fail('Not allowed.', 405);
    if (!str_starts_with((string)($_SERVER['CONTENT_TYPE'] ?? ''), 'application/json')) fail('Please use the form on the page.');
    $raw = (string)file_get_contents('php://input', false, null, 0, MAX_BODY + 1);
    if (strlen($raw) > MAX_BODY) fail('That picture is too large. Please choose a smaller one.', 413);
    $v = json_decode($raw, true);
    if (!is_array($v)) fail('Please use the form on the page.');
    return $v;
}
function new_id(): string { return bin2hex(random_bytes(8)); }
function photo_path(string $id): string { return DATA . "/photos/$id.jpg"; }

switch ((string)($_GET['do'] ?? '')) {
case 'state':
    out([
        'wish'  => array_values(array_map(fn($w) => ['name' => $w['name'], 'msg' => $w['msg']],
                   array_filter(read_list('wish'), fn($w) => $w['ok'] && !$w['private']))),
        'photo' => array_values(array_map(fn($p) => ['id' => $p['id'], 'w' => $p['w'] ?? 4, 'h' => $p['h'] ?? 3, 'name' => $p['name'] ?? ''],
                   array_filter(read_list('photo'), fn($p) => $p['ok']))),
    ]);

case 'image':
    $id = (string)($_GET['id'] ?? '');
    foreach (read_list('photo') as $p) {
        if ($p['id'] === $id && ($p['ok'] || is_host()) && is_file(photo_path($id))) {
            header('Content-Type: image/jpeg');
            header('X-Content-Type-Options: nosniff');
            header('Cache-Control: private, max-age=300');
            readfile(photo_path($id));
            exit;
        }
    }
    fail('Not found.', 404);

case 'rsvp':
    $v = body();
    $name = text($v['name'] ?? '', 100);
    $phone = phone($v['phone'] ?? '');
    $reply = $v['reply'] ?? '';
    $count = filter_var($v['count'] ?? 1, FILTER_VALIDATE_INT, ['options' => ['min_range' => 1, 'max_range' => 10]]);
    if ($name === '') fail('Please type your name.');
    if ($phone === '') fail('Please check your phone number.');
    if (!in_array($reply, ['Yes', 'No', 'Maybe'], true)) fail('Please choose your reply.');
    if ($reply === 'No') $count = 0;
    elseif ($count === false) fail('Please choose between 1 and 10 people.');
    slow_down();
    $updated = change('guest', function (array &$list) use ($name, $phone, $reply, $count): bool {
        foreach ($list as &$g) {
            if ($g['phone'] === $phone) {
                $g = ['name' => $name, 'reply' => $reply, 'count' => $count, 'at' => time()] + $g;
                return true;
            }
        }
        unset($g);
        if (count($list) >= MAX['guest']) fail('The guest list is full. Please call the family.', 409);
        $list[] = ['id' => new_id(), 'name' => $name, 'phone' => $phone, 'reply' => $reply, 'count' => $count, 'at' => time()];
        return false;
    });
    out(['ok' => true, 'updated' => $updated]);

case 'wish':
    $v = body();
    $name = text($v['name'] ?? '', 100);
    $msg = text($v['msg'] ?? '', 500);
    if ($name === '' || $msg === '') fail('Please type your name and your blessing.');
    $phone = phone($v['phone'] ?? '');   // optional, for a thank-you message; only the family page ever sends it out
    if ($phone === '' && text($v['phone'] ?? '', 40) !== '') fail('Please check your phone number, or leave it blank.');
    slow_down();
    change('wish', function (array &$list) use ($name, $msg, $phone, $v): void {
        if (count($list) >= MAX['wish']) fail('The sky is full of blessings. Thank you!', 409);
        $list[] = ['id' => new_id(), 'name' => $name, 'phone' => $phone, 'msg' => $msg, 'private' => !empty($v['private']), 'ok' => false, 'at' => time()];
    });
    out(['ok' => true]);

case 'photo':
    $v = body();
    $src = is_string($v['src'] ?? null) ? $v['src'] : '';
    $raw = str_starts_with($src, 'data:image/jpeg;base64,') ? base64_decode(substr($src, 23), true) : false;
    $size = $raw ? @getimagesizefromstring($raw) : false;
    if (!$size || $size[2] !== IMAGETYPE_JPEG || $size[0] * $size[1] > 4_000_000) fail('That file is not a picture we can use. Please choose a photo.');
    $name = text($v['name'] ?? '', 60);
    $image = @imagecreatefromstring($raw);
    if (!$image) fail('That file is not a picture we can use. Please choose a photo.');
    slow_down();
    change('photo', function (array &$list) use ($image, $size, $name): void {
        if (count($list) >= MAX['photo'] || count(array_filter($list, fn($p) => !$p['ok'])) >= MAX_WAITING_PHOTOS) {
            fail('The album is full for now. Please try again later.', 409);
        }
        $id = new_id();
        if (!is_dir(DATA . '/photos')) mkdir(DATA . '/photos', 0770, true);
        // Saving a fresh copy removes hidden details such as the place the photo was taken.
        if (!imagejpeg($image, photo_path($id), 80)) fail('Sorry, this could not be saved. Please try again.', 500);
        $list[] = ['id' => $id, 'name' => $name, 'w' => $size[0], 'h' => $size[1], 'ok' => false, 'at' => time()];
    });
    out(['ok' => true]);

case 'host':
    if (!is_host()) fail('That family key is not correct.', 403);
    if (($_SERVER['REQUEST_METHOD'] ?? '') === 'GET') {
        out(['guest' => read_list('guest'), 'wish' => read_list('wish'), 'photo' => read_list('photo')]);
    }
    $v = body();
    $type = $v['type'] ?? '';
    $action = $v['action'] ?? '';
    if (!in_array($type, ['guest', 'wish', 'photo'], true) || !in_array($action, ['approve', 'hide', 'remove'], true) || ($type === 'guest' && $action !== 'remove')) fail('Not allowed.');
    $found = change($type, function (array &$list) use ($v, $type, $action): bool {
        foreach ($list as $i => $item) {
            if ($item['id'] !== ($v['id'] ?? '')) continue;
            if ($action === 'remove') {
                if ($type === 'photo') @unlink(photo_path($item['id']));
                unset($list[$i]);
            } elseif (empty($item['private'])) {
                $list[$i]['ok'] = $action === 'approve';
            }
            return true;
        }
        return false;
    });
    if (!$found) fail('That item is no longer there. Please refresh.', 404);
    out(['ok' => true]);
}
fail('Not found.', 404);
