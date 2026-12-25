# Node Noodle Nuker — FAQ

## Running cleanup

### Why is Clean Up Entire Node Tree missing?

Open a non-empty, editable tree in Geometry Nodes, the Shader Editor or the Compositor. Check that **Node Noodle Nuker** is enabled. The command appears in the right-click menu, the **Node** menu and `F3` search. It is unavailable for linked, read-only trees or while another cleanup is running on the same tree.

### Why are some cleanup options hidden?

**Layout Only** hides settings for node copies, links, colours and socket visibility. Switch to **Full Cleanup** to see those settings again. In **Adjust Last Operation** (`F9`), some options also depend on the type of tree you are editing.

### Can I clean just one part of a tree?

Selection does not limit cleanup. The command affects the whole open tree. To clean one node group without rearranging the surrounding tree, enter that group and run cleanup there. If it is shared, make a single-user copy first if you want an independent layout.

## Layout and connections

### Why are some wires still long or nodes still overlapping?

Shared inputs, frames and cyclic connections can limit the layout. If no safe improvement is found, some or all of the original arrangement stays in place. Try **Layout Only** from the original tree if you want to compare the results without changing connections, or make a final adjustment by hand.

### Why did cleanup keep some reroutes?

Check that **Simplify Reroutes** is enabled in **Full Cleanup**. Cleanup keeps labelled, coloured or otherwise marked reroutes and unfinished paths. A plain reroute can also stay if bypassing it would make links harder to read or change the result.

### Why did my material, geometry or composite change after cleanup?

Full Cleanup is designed to preserve the result of the tree. If you see an unexpected change, use **Undo**, then try **Layout Only** to move nodes without changing their connections. If it happens again, include a small example in a bug report.

### Can I undo a cleanup after pressing Esc?

Yes. `Esc` requests a stop and keeps the changes made so far. Use **Undo** to return the tree to its previous state in one step.

## Local inputs and colours

### How do I keep one Group Input node?

Turn off **Create Local Group Inputs** before cleanup. This keeps the existing number of Group Input nodes; it does not merge copies already made. If **Position** or **Index** nodes are still copied, turn off **Create Local Position / Index Nodes** as well.

### Why did a shared control keep its original colour?

**Highlight Shared Sources** is off by default. Enable it in **Full Cleanup** to colour nodes with no inputs that feed more than one other node. **Preserve Existing Colours** can keep a custom colour, and automatic colouring is skipped in trees with animation or drivers. For Group Inputs, **Match Group Input Colours** applies to nodes with one connected interface output.

### Why do two controls with the same value have different colours?

Two separate controls stay independent even when their values match. Use the socket names and links to identify a control; colours are a visual aid.

## Support

### What should I include in a bug report?

[Open an issue on GitHub](https://github.com/bluenile3d/node-noodle-nuker/issues) with:

- Blender version, add-on version and operating system.
- Node editor, cleanup mode and any settings changed from their defaults.
- Steps to reproduce the problem and the full error message, if any.
- Before-and-after screenshots or a small `.blend` file that reproduces the issue, if you can share them publicly.
