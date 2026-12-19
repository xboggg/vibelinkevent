# Baby Aryee outdooring site: design

Approved by Edmund 19 Dec 2026 ("Go ahead"). Event: Sunday 27 December 2026, 10:00 AM GMT, Kasoa.

**Why:** guests get one link on WhatsApp, reply in a minute, leave a blessing; the family sees replies privately.

**Approaches:** (1, chosen) keep the page from `Aryee-Mobile.zip`, replace its Node server with the PHP + JSON file pattern already used by Frank & Hannah; (2) run the Node server as is: a new service to look after, and its README says it is not ready for the public; (3) start over: loses a design he likes.

**Goals**
- Look unchanged: moon, balloon, clouds, colours.
- RSVP: the same phone number changes the earlier reply.
- Blessings: shown after the family approves, unless the guest ticks "keep private".
- Photos from guests: shown only after approval.
- "Order of the day" on the Ceremony page.
- WhatsApp share picture; pictures light enough for mobile data.
- Guest names and numbers visible only with the family key.

**Must not happen:** a made-up phone number shown to guests; her name in the page source before the ceremony; the family key or guest data in the public GitHub repo; going live without Edmund's yes.

**Live since 19 Dec 2026** at https://babyaryee.vibelinkevent.com (server 38; guest data kept outside the web folder).

**Waiting on Edmund:** confirmed venue, programme, two portraits, name decision. All live in `details.js`; blanks are hidden or say "to be confirmed".
