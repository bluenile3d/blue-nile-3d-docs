# RUNIC — FAQ

## Fonts, symbols, and phrases

### Why do symbols disappear after I change text mode?

Switch back to the original font and mode on the same inscription. RUNIC keeps separate **Text** and **Symbols** drafts for each font. **Clear All** empties the current sequence.

If the new font shows **Substituted positions** or **Missing glyphs at positions**, open [Edit Symbols](user-guide.md#symbols) and replace just the affected slots.

### Why is the Text option unavailable for a font?

Some fonts have no keyboard mapping. Choose **Symbols** to pick glyphs directly, or filter **Browse Fonts** by **Can type**. For hand-drawn symbols, use **My Runes → Edit Keyboard Mapping** to assign keys.

### Why is Phrase mode unavailable?

Choose **Inscription → Browse Fonts → Has phrases**. The font needs a prepared phrase set. Use a path or at least two face placements. **Single Rune** cannot use phrases.

### Why can't I change fonts while weathering is enabled?

Turn off **Wear & Damage → Weathered Runes** before switching fonts, importing a library or changing keyboard assignments. **Draft** skips the visible wear but leaves the font controls locked.

### Why is RUNIC using a saved font but its browser features are unavailable?

The project has a copy of the font, but the matching **My Runes** library is missing or different. You can keep the existing lettering and adjust placement and appearance.

If prompted, click **Verify Project Font**. Restore the matching library and choose **Relink** to recover its symbols and Random options. If only a different revision is available, compare **Current** and **Proposed** before accepting **Use Library Revision**. See [Saved project fonts](user-guide.md#saved-project-fonts).

## Personal libraries

### Where are my personal libraries stored?

Choose **My Runes → Open My Runes Folder**. The library is separate from the installed extension. If a library disappears from the list but its files are still there, choose **Recover My Runes Catalogue**, review the entries and click **Recover**. This cannot recreate a lost font file from a saved inscription.

### Can I use my own fonts?

Yes. Choose **My Runes → Import Font File** for an OTF or TTF. To [import a font](user-guide.md#importing-a-font) without changing the selected inscription, make an ordinary object active first.

### Can I use hand-drawn symbols?

Yes. Choose **My Runes → Import Drawings**. If a symbol with separate dots or strokes splits into several runes, use **Single** for one mark or **Even Grid** for a [regular drawing sheet](user-guide.md#importing-hand-drawn-symbols). For an irregular sheet, increase **Join Nearby** in **Auto Separate**.

### How do I clean a noisy imported drawing?

In the import dialog, use **Remove Specks** for stray dots. Under **Advanced**, try **Image Preparation → Filtered** and a little **Trace Smoothing**. Use **Compare Outlines** to check small openings and thin strokes before saving.

For an existing inscription, try [Simplify Outline](user-guide.md#outline-cleanup-and-smoothing) in **Appearance**. To change the original trace, import the drawing again.

### Why is my new keyboard mapping missing in another application?

After saving the mapping, choose **My Runes → Export Current Font**. Install the exported copy and reopen the application. Uppercase and lowercase keys are separate assignments.

### Can I undo a change to a personal font?

Blender's Undo does not reverse a saved library change. Select an inscription using the font and choose **My Runes → Revert Library Revision** if available. Review the affected inscriptions before confirming. This restores the previous revision on disk.

## Placement and surfaces

### Why are some runes missing?

In Object Mode, click **Placement → Check Placement**. Check the reported positions before changing the sequence.

| Message | What to try |
| --- | --- |
| **Unsupported or empty** | Check the reported slot in **Edit Symbols** and choose a glyph the font contains. |
| **Beyond the ends** | Widen the range, reduce **End Clearance** or use [Fit Text](user-guide.md#check-placement-and-fit-text). |
| **At sharp corners** | Move the row away from the bend or reduce **Corner Clearance** if available. |
| **At zero taper** | Increase the size multiplier at the affected end. |
| **Over capacity** | Shorten the sequence or create more positions. On faces, reduce **Faces per Rune**. |

If a short sequence leaves faces empty, turn on **Repeat to Fill** in **Text** or **Symbols**. If the sequence is longer than the selection, RUNIC keeps the extra symbols for later.

### Why is Fit Text unavailable?

Use an open path. For a single loop, choose **Fill Closed Path**. For face placements, choose **Fit Faces**. A keyframe or driver on **Rune Size** also prevents fitting. Edit the animation instead.

If fitting fails, the old size stays in place. Check the range and offsets, then try **Align → Start** or **Center**. Confirm the font is available, **Viewport** is on and any attached surface still exists.

### How do I make runes gradually smaller along a curve?

Enable **Placement → Taper**. Try **Start Size ×** at 1 and **End Size ×** at 0.55 for a [tapered inscription](user-guide.md#fit-an-inscription-to-a-blade). Turn off **Follow Reading Direction** if reversing the lettering should leave the smaller end in place.

### Why are runes crowded at a sharp curve corner?

In **Placement**, enable **Avoid Sharp Corners**. Reduce **Rune Size** or increase **Character Spacing**. On a path without a surface target, increase **Corner Clearance** to leave more room around the bend.

### How do I draw runes onto a surface?

Select a mesh in Object Mode and choose **Draw RUNES on Surface**. Review the stroke in **Refine Drawn Path** and click **Apply**. To [refine the stroke later](user-guide.md#refining-a-saved-path), select the inscription and choose **Placement → Drawn Path → Refine Path**.

### Why are my surface runes distorted?

In **Surface**, try **Clean** to keep each rune rigid. If the runes need to bend, choose **Wrap** and enable **Refine Wrap Geometry**. With **Project from Rune Face** enabled, reduce **Projection Distance** or **Max Surface Angle** if strokes jump to another surface. Increase **Surface Lift** slightly if the runes intersect the target.

### What if the surface target, face source, or direction guide is missing?

- **Surface target:** Choose a replacement under **Surface → Surface Target**, or use **Detach from Surface** to continue without it.
- **Face source:** RUNIC keeps the saved positions. Select replacement faces in Edit Mode and [rebind the inscription](user-guide.md#rebind-after-editing-a-mesh).
- **Direction guide:** The runes keep their last orientation. Set a new **Direction Guide** under **Surface** and click **Refresh Face Alignment**.

### Why does a selected-face result look uneven?

Use **Placement → Fit Faces** and adjust **Face Margin**. For a connected strip, try **Surface → Follow Faces**. If the source has modifiers that change face positions or normals, enable **Use Modified Surface**. Click **Refresh Face Alignment** after editing the modifiers or direction guide.

## Geometry and export

### I can see artifacts around curves, corners, or overlapping details. What should I do?

Open **Appearance → Clean Up**. Set **Font Repair** to **Safe** first. Try a stronger setting if spikes remain. Enable **Repair Small Corners** for tiny notches between straight strokes. [Compare the same bevel before and after repair](user-guide.md#outline-cleanup-and-smoothing).

### Thin strokes or sharp corners look broken after beveling. What should I do?

Reduce **Bevel Width** or **Outline Width** before adding more **Segments**. Check the small gaps in **Inscription → Final**. If the problem appears only with voxel weathering, try a smaller **Voxel Size** or less **Wear Depth**.

### Why does Simplify Outline seem to do nothing?

The glyph may already have simple edges, or a stronger setting could close an opening or make contours cross. Use **Shape Smoothing** to soften corners. To simplify the line the lettering follows, use **Placement → Drawn Path → Refine Path** instead.

### Why is weathering slow?

Choose **Inscription → Draft** while editing. For repeated letters, enable **Wear & Damage → Share Damage on Repeated Runes**. Try **Subdivision · Light Wear** or increase **Voxel Size** for a coarser remesh. Switch back to **Final** to inspect fine details.

### How do I weather only the outline?

For a raised body with a border, choose **Wear & Damage → Weather → Outline Only**. To keep a border aligned with a weathered body instead, choose **Body and Outline** and enable **Link Body & Outline**.

### Are the path guide points part of the final model?

No. **Appearance → Show Path Guide** displays points in the viewport only. Reduce **Guide Radius** if the points obscure the lettering.

### Which UV layout should I use?

Enable **Materials & UVs → Generate UV Map**. Start with **Packed** for baking, **Planar · Shared Direction** for a consistent texture direction or **Box Projection** if the side walls look stretched. [Planar and box layouts](user-guide.md#uv-layouts) can overlap.

### How do I prepare a RUNIC result for texturing or export?

Choose **Finish → Create Mesh Copy** to make a separate mesh at the current frame. Check its UVs and materials. If the receiving application requires UV textures, bake shader effects such as triplanar mapping before export.

### Why does the mesh copy look different from the viewport?

**Create Mesh Copy** uses **Final** detail even when the viewport is in **Draft**. Switch to **Inscription → Final** to compare them. Other modifiers use their viewport settings. A mesh copy does not update when you edit the inscription or change frames.

### How do I bring back the editable inscription?

Select the finished mesh and click **Return to Source**. If the copy is gone, return to the original view layer, deselect everything and choose **Restore Hidden Source**. Select the inscription and click **Restore**.

If you already revealed the original by hand, select it and use **Restore Source Visibility**. A finished mesh cannot recreate a deleted source.

## Support

### What should I include in a bug report?

Include your RUNIC and Blender versions, operating system, font, object type and placement method. Describe what you did, what you expected and what happened. Include the full error message and, if useful, a screenshot or a small `.blend` file that reproduces the issue.
