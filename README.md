# Wonder Who?

A two-player guessing game with seven sets. The original snowmen use ChatGPT Images. Elves and gifts use illustrated sheets with card coordinates and traits in public/app.js. Gingerbread and reindeer use winter.png and details.png, layered by public/art.js using the eight bits in public/traits.json in the same order as Hints. Trees use sheets.tree.rows in public/app.js. Eight trees have stars, eight have angels and eight have neither. Six gifts use each wrapping style. Male Elves is the medium set. Its rows encode outfit color, hair, hat direction, pompom, neckwear, mouth, glasses, freckles and held object. Each value occurs equally often within its category. The snowman bit order in public/traits.json is hat, scarf, carrot nose, holding something, buttons, melting, gloves, smile.

## Open on your computer

Install Ruby 3.1 or newer with Bundler. In a terminal in this folder run

    bundle install
    bundle exec ruby test.rb
    bundle exec ruby server.rb

Open http://localhost:3000 in a current browser. Keep the terminal open. Stop with Ctrl+C. Opening index.html directly won't connect to Ruby. For a solo test, open the same URL in a private window as well.

For two computers on the same network, Player 2 can use the first computer's local IP address, for example http://192.168.1.25:3000, if the network allows connections between devices. Only allow access on a trusted network.

## Deploy for different networks

Use a web service that runs Docker containers, such as Render. Put this folder in a private Git repository and connect it to a new Docker web service. Use the included Dockerfile at the repository root, one running instance, and the default container command. The server reads PORT and otherwise uses 3000. No database or API key is needed. After deployment, both players open the same public HTTPS address supplied by the host. Static website hosting alone won't run the game.

Rooms live in memory. Restarts, redeployments, or a sleeping host can clear games. Rooms expire after two hours without requests. Keep each tab open through the round. Refreshing the same tab restores the seat. Closing it or leaving may require starting a new room. Share the code privately. This is a small classroom game without accounts or a public matchmaking service.

## Play

1. Enter a nickname. One player chooses a set. The other enters the five-character code and clicks Join.
2. Each player gets a secret card. Keep it hidden. Decide together who starts.
3. Ask and answer out loud. Hints are optional.
4. Flip pictures that don't match the answer. For example, if the answer to “Has a hat?” is yes, flip everyone without a hat. Flips are private and can be undone at any time during the round. Tap a name or number outside Guess mode for a closer look.
5. To guess at any time, click Guess and then the name or number. A correct guess wins. You may keep playing after one miss. A second miss gives your friend the win.
6. Both players can choose Play again to start a fresh round in the same room.

## Adding sets

Each entry in public/app.js lists the set title, labels, descriptions, questions, preview index and label color. Gifts have five traits (bag, green, wrapping style, bow, tag), stored in sheets.gift.rows. The wrapping codes 0–3 mean plain, stripes, polka dots and snowflakes respectively. Register new keys in server.rb and public/art.js too. Choose Leave to switch sets after a game.
