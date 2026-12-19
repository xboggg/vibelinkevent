<?php
// Copy to config.php on the server. config.php must never go to GitHub (the repo is public).
return [
    'key'  => '',                  // family key, at least 20 random characters
    'data' => __DIR__ . '/data',   // replies, blessings and photos; live uses /var/lib/babyaryee, outside the web folder
];
