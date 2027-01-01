# Gearyard

Grid-machine puzzle game inspired by Cell Machine. Open `index.html`; no build required.

Goal: destroy every target.

Parts:
- Piston: moves and pushes a chain.
- Press: copies the part behind it to the cell in front.
- Spin CW / CCW: rotates adjacent parts.
- Crate: pushable block.
- Rail: allows movement along one axis.
- Wall: blocks movement.
- Pit: consumes an incoming part.
- Target: removed when reached.
- Replicator: each tick, creates copies of itself in every adjacent empty cell or target cell. Replication spreads as a wave, so a single seed can fill the connected open area. Walls and other parts block it.

Levels: tap a part in the lit zone, then an empty lit cell. Sandbox: pick a part and tap to place; tap again to rotate; right-click or Erase to remove. Keys: Space run/pause, R rotate brush.
