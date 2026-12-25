# Node Noodle Nuker — User Guide

Node Noodle Nuker arranges the node tree currently open in Geometry Nodes, the Shader Editor or the Compositor.

## Installation

Node Noodle Nuker requires Blender 5.2 or later.

1. Open [GitHub Releases](https://github.com/bluenile3d/node-noodle-nuker/releases/latest) and download the add-on ZIP under **Assets**. Do not use GitHub's **Source code (zip)** archive or extract the add-on ZIP.
2. In Blender, open **Edit → Preferences → Get Extensions**. Choose **Install from Disk** from the upper-right menu and select the ZIP.
3. Enable **Node Noodle Nuker** if Blender does not enable it automatically.

## Clean up a node tree

1. Open the tree you want to arrange. To work inside a group, select it and press `Tab` to enter it.
2. Right-click an empty part of the node editor and choose **Clean Up Entire Node Tree**. The same command is available from the **Node** menu and `F3` search.
3. Review the layout and the resulting material, geometry or composite. Press `Home` over the editor if you need to frame all the nodes.

[![The node editor context menu with Clean Up Entire Node Tree](../assets/images/node-noodle-nuker/context-menu.png){ .docs-shot loading=lazy width=1440 height=900 }](../assets/images/node-noodle-nuker/context-menu.png)

Cleanup affects the **entire open tree**, not just selected nodes. It does not clean nested groups automatically. If several objects or materials use the same node group, they all see the updated layout. Make a single-user copy first if you want to keep the original group unchanged. Linked, read-only trees cannot be cleaned directly.

## Choose a cleanup mode

| Mode | What it changes |
| --- | --- |
| **Full Cleanup** | Arranges nodes and applies the enabled options for local inputs, colours, reroutes and Group Input output visibility. This is the default. |
| **Layout Only** | Moves nodes without changing links, colours or socket visibility. It does not create local inputs or remove reroutes. |

Set the defaults in **Edit → Preferences → Add-ons → Node Noodle Nuker**. They apply across files.

[![Node Noodle Nuker preferences showing the default Full Cleanup settings](../assets/images/node-noodle-nuker/preferences.png){ .docs-shot loading=lazy width=1018 height=292 }](../assets/images/node-noodle-nuker/preferences.png)

Press `F9` immediately after cleanup to open **Adjust Last Operation** and change the mode or settings for that run without changing your defaults. Running **Layout Only** separately does not reverse a previous **Full Cleanup**; undo the earlier run if you need to start from the original tree.

[![Adjust Last Operation showing cleanup options for the open shader group](../assets/images/node-noodle-nuker/adjust-cleanup.png){ .docs-shot loading=lazy width=1440 height=900 }](../assets/images/node-noodle-nuker/adjust-cleanup.png)

## Full Cleanup settings

### Local inputs and reroutes

- **Create Local Group Inputs** adds nearby copies of a Group Input to shorten long connections. These copies expose the same group inputs, so changing one input still affects all branches that use it. Turn this off to keep the existing number of Group Input nodes; it does not merge copies already in the tree.
- **Hide Unused Group Sockets** keeps connected Group Input nodes expanded and hides their unused outputs. It does not affect other node types. Turning it off does not reveal outputs hidden by an earlier cleanup.
- **Create Local Position / Index Nodes** allows local copies of **Position** and **Index** in Geometry Nodes. This setting is separate from Group Input copies and does not duplicate editable values such as **Value**, **RGB** or **String** nodes.
- **Simplify Reroutes** bypasses plain reroutes where the links can be preserved and the result stays readable. It keeps paths that are annotated or unfinished, and can retain ordinary reroutes where bypassing them would make the layout worse. Cleanup does not create new reroute nodes.

### Colours and shared controls

- **Match Group Input Colours** gives Group Input nodes the same colour when each has one connected output for the same interface input. Matching follows the input itself, not its label or value. A Group Input with several connected outputs does not get one matching colour.
- **Highlight Shared Sources** colours output-only controls that feed more than one other node. It changes the source node's colour, not the wires or the nodes it feeds. This option is off by default.
- **Preserve Existing Colours** keeps custom node colours, including manual edits to colours previously assigned by the add-on.

To remove automatic colours, turn off the option that added them and run **Full Cleanup** again. Colours still managed by the add-on return to their previous appearance. Manual edits are kept. The add-on skips automatic colouring in trees with animation or drivers.

## Before and after

These examples use the default **Full Cleanup** settings. No nodes were rearranged by hand afterwards. Click an image to see it at full size.

### Shader Editor: shared noise controls

After cleanup, the copies of **Strength** match one another, and **Offset** has its own colour. Both controls still feed the same three branches.

=== "Before cleanup"

    [![Shader group with overlapping nodes and long links from one Group Input](../assets/images/node-noodle-nuker/cleanup-before.png){ .docs-shot loading=lazy width=1440 height=854 }](../assets/images/node-noodle-nuker/cleanup-before.png)

=== "After cleanup"

    [![The shader group after cleanup, with separated branches and matching colours for each shared control](../assets/images/node-noodle-nuker/cleanup-after.png){ .docs-shot loading=lazy width=1440 height=854 }](../assets/images/node-noodle-nuker/cleanup-after.png)

### Geometry Nodes: three cylinders

The cylinders share **Height** and **Radius**. After cleanup, each branch has local copies of those inputs and still feeds the same **Join Geometry** node.

=== "Before cleanup"

    [![Overlapping Cylinder and Transform Geometry nodes connected to one Group Input](../assets/images/node-noodle-nuker/geometry-before.png){ .docs-shot loading=lazy width=1180 height=787 }](../assets/images/node-noodle-nuker/geometry-before.png)

=== "After cleanup"

    [![Three separated cylinder branches with local Height and Radius inputs feeding Join Geometry](../assets/images/node-noodle-nuker/geometry-after.png){ .docs-shot loading=lazy width=1180 height=787 }](../assets/images/node-noodle-nuker/geometry-after.png)

### Compositor: two blur branches

One image feeds two **Blur** nodes. After cleanup, the two branches are stacked so you can follow them through **Multiply** to **Add** without tracing overlapping wires.

=== "Before cleanup"

    [![Two overlapping Blur nodes obscure their connections](../assets/images/node-noodle-nuker/compositor-before.png){ .docs-shot loading=lazy width=1180 height=787 }](../assets/images/node-noodle-nuker/compositor-before.png)

=== "After cleanup"

    [![Two separate Blur and Multiply branches meet at Add before Group Output](../assets/images/node-noodle-nuker/compositor-after.png){ .docs-shot loading=lazy width=1180 height=787 }](../assets/images/node-noodle-nuker/compositor-after.png)

## Review or undo a cleanup

Cleanup is designed to preserve the result of the node tree. Frames keep their contents, and group interfaces are not rewritten. Long wires or backward links can remain where shared controls, frames or cyclic connections limit the layout. **Full Cleanup** can keep the original connections when rerouting would make the graph harder to follow.

Press `Esc` to stop. Blender may need to finish the current stage first, and completed changes are kept. Use **Undo** to restore the whole operation in one step.

## Troubleshooting and support

See the [FAQ](faq.md) for missing commands, unexpected layouts and colour differences.
