# RUNIC — User Guide

RUNIC places lettering and symbols on editable paths, individual points and mesh faces. You can change the lettering, adjust how it fits the model and make a separate mesh when the design is ready.

## Installation

RUNIC requires Blender 5.2 or later.

1. Download the RUNIC ZIP and leave it compressed.
2. In Blender, open **Edit → Preferences → Get Extensions**. Choose **Install from Disk** from the upper-right menu and select the ZIP.
3. Enable **RUNIC** if needed. In the 3D Viewport, press `N` and open the **RUNIC** tab.

## How RUNIC works

An inscription is the editable RUNIC object. Select it in Object Mode to change the font and lettering in **Inscription**, arrange the runes in **Placement** and adjust their shape in **Appearance**. When the lettering follows a curve, you can still edit the curve itself.

For a first inscription, try the [quick start](index.md#quick-start). Select any illustration in this guide to open it at full size.

### Opening an older project

Save a copy of the project first. Opening a file leaves existing inscriptions unchanged. To edit one, select it in Object Mode and click **Update to RUNIC 4** if prompted. Linked objects need a local editable copy.

If **Verify Project Font** appears, [check the saved font](#saved-project-fonts) before replacing it. Check the lettering, surface fit and any [animation](#animation), then run **Check Placement** before saving.

## Creating RUNIC objects

### Line, Circle, Arch, and Single Rune

In Object Mode, deselect everything and choose **Line**, **Circle**, **Arch** or **Single Rune**. The first three create editable curves. **Single Rune** places one mark without a path. With an inscription selected, use **Inscription → New Inscription** to add another.

[![Runes arranged in an arch, around a circle and along a blade, with a single rune on the right](../assets/images/runic/creation-modes.png){ .docs-shot loading=lazy width=1189 height=840 }](../assets/images/runic/creation-modes.png)

### Existing curve

Select an editable curve in Object Mode and click **Add RUNIC to Selected Curve**. For a curve that follows a mesh, position it near the intended surface, select only the curve and mesh, then click **Add RUNIC to Curve on Surface**.

### Selected mesh edges

In Edit Mode, use Edge Select to select one continuous, unbranched chain or loop. Choose **RUNES along Selected Edges**. RUNIC creates a separate editable curve attached to the mesh. Changing the edge selection later does not redraw the curve.

### Selected mesh faces

In Edit Mode, use Face Select to select the faces and click **RUNES on Selected Faces**. RUNIC creates one editable object with a position on each face. You can [group faces, adjust the fit or change the selection](#selected-faces) later.

### Drawing on a mesh surface

Select a mesh in Object Mode and choose **Draw RUNES on Surface**. Draw one continuous stroke. When you release it, **Refine Drawn Path** opens.

- **Smooth** reduces jitter. **Decimate** reduces the number of control points. A value of 50% does not mean half the points will be removed.
- **Preserve Corners** keeps deliberate changes in direction. Both endpoints stay fixed.
- **Original** shows the starting path. Set both sliders to zero to keep every sample. Use **Update Preview** if the preview is waiting for an update.

[![Refine Drawn Path with Preserve Corners enabled and 347 samples reduced to 26 control points](../assets/images/runic/refine-path.png){ .docs-shot loading=lazy width=1122 height=704 }](../assets/images/runic/refine-path.png)

Click **Apply** to create the inscription or **Cancel** to discard the stroke. If the stroke crosses a gap, check where the preview stops before choosing **Use This Segment**. To start again, enable **Redraw on confirm** and confirm.

### Refining a saved path

Select the inscription and open **Placement → Drawn Path → Refine Path**. Use **Restore Drawn Stroke** to start from the original samples. If you have edited the curve, confirm **Replace my path edits** only if you want to discard those edits.

Choose **Use Current Path** to refine the edited curve instead. Applying this change replaces the saved starting path. Duplicate the inscription first if you want both versions.

[![Restore Drawn Stroke on a sword blade, reducing 417 samples to 11 control points](../assets/images/runic/sword-refine.png){ .docs-shot loading=lazy width=1344 height=815 }](../assets/images/runic/sword-refine.png)

Refinement needs one open Bézier or Poly spline. If the surface has changed, check the new projection before accepting it. Run **Check Placement** again after changing the length of the path.

## Fonts and text sources

### Choosing a font

In **Inscription → Browse Fonts**, search by font name, glyph, key or character code. Use **Can type** for keyboard input or **Has phrases** for prepared sequences. Select a card to preview the lettering, then click **Use Selected Font**. This also saves changes to **Favourites**.

[![Browse Fonts showing the Elder Futhark preview and filters for typing, phrases, favourites and recent fonts](../assets/images/runic/browse-fonts.png){ .docs-shot loading=lazy width=1370 height=810 }](../assets/images/runic/browse-fonts.png)

RUNIC remembers **Text** and **Symbols** separately for each font on each inscription. Switch back to the same font and mode to recover your lettering.

### Random

Set **Length** to choose how many symbols to generate along a path. Change **Seed** to try another arrangement. With the same font, symbol selection and length, the same seed reproduces the sequence. On faces, RUNIC fills the available positions. **Single Rune** generates one mark.

### Text

Type in **Text**, or in **Rune** for a single mark. A key can produce a symbol instead of a letter. If a font has no keyboard mapping, use **Symbols**.

### Symbols

Click **Edit Symbols** to choose individual glyphs, or **Choose Rune** for a single mark. Each number in the strip identifies a position in the sequence.

1. Use **Append** to add a glyph at the end. **Insert Before** adds one before the selected position.
2. To change one rune, click its number or set **Slot**. With **Replace Selected** active, pick a replacement. Select the next position explicitly if you want to replace another rune.
3. Use **Move Left**, **Move Right** or **Remove** to adjust the sequence. Click **Apply** to keep the changes or press `Esc` to discard the edits made in the dialog.

[![Edit Symbols with slot 2 selected for replacement in a four-rune inscription](../assets/images/runic/replace-symbol.png){ .docs-shot loading=lazy width=1370 height=810 }](../assets/images/runic/replace-symbol.png)

**Remove Last** and **Clear All** in the sidebar act immediately. If a new font shows **Substituted positions** or **Missing glyphs at positions**, check those slots in **Edit Symbols**.

On selected faces, **Repeat to Fill** repeats a short **Text** or **Symbols** sequence. For example, three symbols on eight faces give **ABCABCAB**. With repeating off, the last five faces stay empty. If you reduce the number of faces, RUNIC keeps the extra symbols in the draft.

### Phrase

Choose **Phrase** and select a prepared sequence from the **Phrase Bank**. For example, try **Kylver rune row** with **Elder Futhark**. This mode is available for fonts with phrases on paths and on face selections with at least two placements.

### Bundled font index

Expand a category to check which fonts support typing. **Symbols** counts the glyphs in the picker. **Phrases** counts the prepared choices. Your imported fonts are listed separately in [My Runes](#personal-libraries).

??? note "Historical"

    | Font | Text | Symbols | Phrases |
    |---|---|---:|---:|
    | Anatolian Hieroglyphs | — | 583 | — |
    | Bamum | — | 655 | — |
    | Coelbren y Beirdd | — | 71 | — |
    | Duployan | — | 141 | — |
    | EBH Runes | Yes | 28 | 12 |
    | Egyptian Hieroglyphs | — | 1,071 | — |
    | Elder Futhark | — | 24 | 5 |
    | Glagolitic | — | 94 | — |
    | KEIL Cuneiforms | Yes | 37 | — |
    | Khitan Seal Glyphs | — | 80 | — |
    | Mayan | Yes | 52 | — |
    | Meroitic | — | 122 | — |
    | Naxi Pictographs | — | 2,164 | — |
    | Nüshu | — | 396 | — |
    | Ogham Lithic | — | 28 | 4 |
    | Old North Arabian | — | 32 | — |
    | Old South Arabian | — | 32 | — |
    | Phags-pa Book | — | 56 | — |
    | Phags-pa Tibetan | — | 52 | — |
    | Runic | — | 88 | 7 |
    | Runic Beagnoth | — | 45 | 2 |
    | Runic Ruled | — | 88 | 7 |
    | Sani Yi Symbols | — | 2,887 | — |
    | Shuishu Symbols | — | 471 | — |

??? note "Magical"

    | Font | Text | Symbols | Phrases |
    |---|---|---:|---:|
    | Alphabet of the Genii | Yes | 40 | — |
    | Ancient Runes | — | 46 | — |
    | Angelic | Yes | 22 | — |
    | Barddas Runes | Yes | 40 | — |
    | Celestial B | Yes | 22 | — |
    | Coptic | Yes | 64 | — |
    | Daggers | Yes | 29 | — |
    | Enochian | Yes | 22 | — |
    | Hebrew Esoteric | Yes | 62 | — |
    | Malachim A | Yes | 23 | — |
    | Meroitic Hieroglyphics | Yes | 23 | — |
    | Occult Symbols | Yes | 93 | — |
    | Pantheus Voarchadumia | Yes | 26 | — |
    | Passing River B | Yes | 22 | — |
    | Pecti-Wita Runes | Yes | 28 | — |
    | Phoenician | — | 29 | — |
    | Pictish Swirl | Yes | 33 | — |
    | Theban A | Yes | 46 | — |
    | Theban B | Yes | 46 | — |
    | Theban C | Yes | 24 | — |

??? note "Latin"

    | Font | Text | Symbols | Phrases |
    |---|---|---:|---:|
    | 1458 Gutenberg | Yes | 344 | 20 |
    | 1483 Koberger | Yes | 157 | 20 |
    | 1501 Manutius | Yes | 506 | 20 |
    | 1513 Prayer Book | Yes | 196 | 20 |
    | 1518 Neudoerffer Fraktur | Yes | 260 | 20 |
    | 1520 Gilgengart | Yes | 159 | 20 |
    | 1999 Anglaise | Yes | 297 | 20 |
    | 1999 Carolina | Yes | 164 | 20 |
    | 2000 Bastarda | Yes | 170 | 20 |
    | 2000 Uncialis | Yes | 110 | 20 |
    | 2001 Rotunda Formata | Yes | 208 | 20 |
    | 2003 Lombarden | Yes | 47 | 20 |
    | Beowulf | Yes | 154 | 20 |
    | Cerne | Yes | 157 | 20 |
    | Cissanthemos | Yes | 162 | 20 |
    | Eadui | Yes | 234 | 20 |
    | EBH Initials | Yes | 32 | 20 |
    | EBH Runes | Yes | 28 | 12 |
    | Joscelyn | Yes | 157 | 20 |
    | Parker Chronicle | Yes | 159 | 20 |

??? note "Fictional"

    | Font | Text | Symbols | Phrases |
    |---|---|---:|---:|
    | Aelfa | Yes | 61 | 5 |
    | Attack Position | Yes | 62 | 11 |
    | Auraboo | Yes | 62 | 12 |
    | Aurebesh Bloops | Yes | 36 | 12 |
    | Aurebesh Calligraphy | Yes | 62 | 12 |
    | Brakiri | Yes | 44 | — |
    | Centauri | Yes | 56 | — |
    | Elfic Caslin | Yes | 130 | 5 |
    | Goblin | Yes | 76 | 5 |
    | Goblin Vertical | Yes | 76 | 5 |
    | Greifswalder Tengwar | Yes | 123 | 5 |
    | Kilrathi | Yes | 60 | — |
    | Krell | Yes | 62 | — |
    | Kromagg | Yes | 25 | — |
    | Mando | Yes | 51 | 12 |
    | Moon Runes | — | 45 | — |
    | Naboo | Yes | 57 | 12 |
    | Stargate | Yes | 38 | — |
    | Tengwar Gandalf | Yes | 65 | 5 |
    | Tengwar Parmaite | — | 94 | — |
    | Tirion Sarati | Yes | 49 | 4 |

??? note "Decorative"

    | Font | Text | Symbols | Phrases |
    |---|---|---:|---:|
    | Interlace Set | — | 21 | — |
    | Knots Zoo Dark | — | 711 | — |
    | Knots Zoo Holy | — | 697 | — |
    | Knots Zoo Rustic | — | 693 | — |
    | Knots Zoo Teeth | — | 693 | — |

## Placement controls

### Check Placement and Fit Text

In Object Mode, leave **Viewport** enabled and click **Placement → Check Placement**. **Last check** shows how many visible runes fit and which positions were skipped. Spaces take up room but do not count as visible runes. Check again after editing the curve, changing other modifiers or moving to a different frame.

| Task | Placement control |
| --- | --- |
| Along an open path | **Fit Text** adjusts **Rune Size** while keeping the spacing, taper and style settings. It can enlarge or reduce the lettering. |
| Around a single loop | **Fill Closed Path** spreads the runes around the circumference. |
| Across selected faces | **Fit Faces** sizes each rune to its face or group. |
| To reset the overall proportions | **Reset Proportions** recalculates size, depth, bevel and related settings. On paths it also resets spacing and offsets. On faces it selects **Fit Faces**. |

If the check reports missing positions, see [Why are some runes missing?](faq.md#why-are-some-runes-missing).

### Fit an inscription to a blade

1. [Draw a path](#drawing-on-a-mesh-surface) from the guard towards the tip. Choose the font and symbols for the blade.
2. In **Placement**, choose **Anchor → Middle** to centre each rune across the line and **Align → Center** to centre the row along it.
3. Enable **Taper** below **Rune Size**. Set **Start Size ×** to 1 and **End Size ×** to 0.55 to taper down to 55% of the base size at the tip. Turn off **Follow Reading Direction** to keep the small end at the tip when you reverse the lettering.
4. Click **Check Placement**, then **Fit Text**. If the tip is too narrow, pull **End** back with **Edit Placement**, apply the change and fit again.

In this example, only 38 of 72 runes fit at the original size. **Fit Text** reduces **Rune Size** from 0.06 to about 0.033 so all 72 fit with the same taper.

=== "Before fitting · 38 of 72"

    [![Check Placement reports 34 runes beyond the ends of the blade at Rune Size 0.06](../assets/images/runic/sword-check.png){ .docs-shot loading=lazy width=1344 height=815 }](../assets/images/runic/sword-check.png)

=== "After fitting · 72 of 72"

    [![All 72 runes fit on the blade with the end size still set to 0.55](../assets/images/runic/sword-fit.png){ .docs-shot loading=lazy width=1344 height=815 }](../assets/images/runic/sword-fit.png)

### Edit Placement in the viewport

For a path with one spline, select the inscription in Object Mode and click **Placement → Edit Placement**. Drag **Across** to move the row sideways or click the arrow to reverse the reading direction.

=== "Open path"

    Drag **Start** and **End** along the path to set the usable range. Enable **Taper** first to adjust the two **Size** handles.

    [![Open path with Start, End, Across, direction and two Size handles](../assets/images/runic/placement-handles.png){ .docs-shot loading=lazy width=1122 height=704 }](../assets/images/runic/placement-handles.png)

=== "Closed path"

    Drag **Phase** to move the first rune around the loop. Turn off **Fill Closed Path** to use the original spacing around only part of the loop.

    [![Phase handle on a closed loop with the direction arrow and Across handle](../assets/images/runic/loop-placement.png){ .docs-shot loading=lazy width=1122 height=704 }](../assets/images/runic/loop-placement.png)

Hold `Shift` for finer movement. Click **Apply** or press `Enter` to keep the changes. Press `Esc` to restore the starting values. Keyframed or driven controls have no draggable handles.

### Paths and edges

| Control | Effect |
| --- | --- |
| **Start** and **End** | Set the usable part of an open path. Values of 0.1 and 0.9 use the middle 80%. Reversing the text keeps the same section. |
| **Align** | Places the row at the start, centre or end of that range. **Original** uses the font's own character positions. |
| **Anchor** | Places the path at the font's **Baseline** or the visible **Bottom**, **Middle** or **Top** of each glyph. |
| **Move Along Path** and **Move Across Path** | Slide the whole row along the path or shift it sideways. |
| **Character Spacing** and **Word Spacing** | Change the gaps between glyphs, or between words in Text and Phrase modes. |
| **Roll Around Path** and **Spin Each Rune** | Roll the lettering around the path or turn each rune in its own plane. |
| **Keep Clear of Ends** | Keeps the full width of each glyph inside the range. Increase **End Clearance** for extra space. |
| **Avoid Sharp Corners** | Skips glyphs that would straddle a bend sharper than **Corner Sharpness**. For paths without a surface target, **Corner Clearance** reserves extra space around the bend. |

**Taper** varies rune size across the active range. **Falloff** of 1 changes size evenly. Lower values concentrate the change near the start, higher values near the end. **Follow Reading Direction** makes the taper reverse with the text.

On several open splines, the range and taper use the combined length. Use the sidebar for these paths. Separate mixed open and closed splines to fit the open paths or fill a single loop.

In **Appearance**, enable **Show Path Guide** to see the path points in the viewport. Adjust their size with **Guide Radius**.

### Single Rune

Move, rotate or scale the object directly. In **Placement**, use **Rune Size**, **Rotate Rune** and **Spin Each Rune** to adjust the mark.

## Selected faces

In **Placement**, set **Faces per Rune** to group neighbouring faces. A value of 2 places one rune across each pair. Disconnected faces and sharply folded regions stay separate. Check **Rune placements** after grouping.

- **Fixed** uses one **Rune Size** for all positions.
- **Fit Faces** scales each rune to its face or group. **Fit Visible Glyphs** measures the visible shape instead of the font's overall size. Increase **Face Margin** to leave more space around each rune.
- **Rotate Rune** turns the symbol within the face. Use **Surface → Face Offset** to move it along the face normal.

### Align runes to a guide

In **Surface**, choose **Upright** to keep a consistent orientation relative to the source object, or **Follow Faces** to follow a connected strip such as a helmet rim.

For a specific direction, choose **Guide Curve** and assign a Bézier curve, Poly curve or edge-only mesh as the **Direction Guide**. Choose **Horizontal** or **Vertical** to set which axis follows the guide. Try **Align Neighbor Directions** if adjacent runes flip.

Enable **Use Modified Surface** to follow face positions and normals after modifiers such as Shrinkwrap. Click **Refresh Face Alignment** after editing the guide or source modifiers. Alignment turns each rune in place. To bend the rune itself, use [Wrap](#fitting-runes-to-a-surface).

### Rebind after editing a mesh

If the face order changes or you want to use different faces, keep the inscription and replace its selection.

1. On the original or replacement mesh, select the new faces in Edit Mode.
2. Choose **Rebind from Selected Faces** and pick the existing inscription.
3. Check the new placement count and face order, then click **Rebind**.
4. Select the inscription and run **Check Placement**. Check **Repeat to Fill** if you now have more faces than symbols.

[![Rebind from Selected Faces previews a change from six placements to four and shows the new reading order](../assets/images/runic/rebind-faces.png){ .docs-shot loading=lazy width=1122 height=704 }](../assets/images/runic/rebind-faces.png)

## Fitting runes to a surface

Select an inscription and choose a mesh under **Surface → Surface Target**. You can also select the inscription and a mesh together and click **Attach to Selected Surface**. Use **Change Surface** to switch targets or **Detach from Surface** to remove the attachment without losing the path.

On face inscriptions, the source mesh determines the placement and direction. A separate **Surface Target** determines how the lettering fits the surface.

- **Clean** keeps each rune rigid. Start here for hard-surface models.
- **Wrap** bends the geometry to follow the target. Use it where a flat rune would lift away from a curved surface.

=== "Before Wrap"

    [![Edges of the runes extending away from a curved sword grip](../assets/images/runic/surface-before-wrap.png){ .docs-shot loading=lazy width=1289 height=875 }](../assets/images/runic/surface-before-wrap.png)

=== "After Wrap"

    [![The same runes following the curved surface of the grip](../assets/images/runic/surface-after-wrap.png){ .docs-shot loading=lazy width=1272 height=880 }](../assets/images/runic/surface-after-wrap.png)

Use **Surface Lift** to move the lettering away from or into the target. For a closer fit in **Wrap**, enable **Refine Wrap Geometry** and start with **Wrap Detail** at 2.

**Project from Rune Face** looks in both directions along each rune's placement axis. Reduce **Projection Distance** or **Max Surface Angle** if strokes jump to the far side of a thin object. Zero distance selects an automatic limit. Where no suitable surface is found, the points remain in the rune's original plane. Turn off **Project from Rune Face** to use the nearest surface instead.

## Appearance and geometry

In **Appearance**, choose **Flat** for filled faces, **Raised** for solid lettering or **Outline** for the border alone.

### Raised geometry

**Raised Depth** sets the thickness. **Reverse Depth** extends the rune on the opposite side of its base. It does not cut into another mesh. For engraved lettering, use a [mesh copy](#finishing-or-removing-runic) as a Boolean cutter.

Without a surface target, **Front Face Scale** changes the width of the front of each raised rune. To make successive runes smaller along a curve, use **Placement → Taper** instead.

Enable **Bevel** to round the edges. Start with a small **Bevel Width** on thin strokes. One segment gives a chamfer. Increase **Segments** for a rounded edge and adjust **Bevel Shape** to change its profile. **Smooth Sides** smooths the side walls while keeping the front and back faces sharp.

### Outlines

Without a surface target, **Outline** creates a tube. Choose a **Round**, **Square** or **Star** profile, then set **Outline Width**. Adjust the cross-section resolution in **Clean Up → Outline Detail**.

Use **Add Outline** to put a border around a flat or raised rune without a surface target. On raised lettering, **Outline Side** places it on the front, back or both. With a bevel enabled, adjust **Outline Embed** to seat the border in the body.

On an attached surface, **Outline** creates a ribbon that follows the mesh. Use **Outline Width** and **Raised Depth** to set its width and thickness.

### Outline cleanup and smoothing

Use **Appearance → Simplify Outline** to reduce excess points in a glyph, especially on traced drawings. Start around 0.3–1% and inspect small holes and curved strokes. In this example, the round openings become more angular as the value increases.

[![A Malachim glyph at 0%, 1% and 5% Simplify Outline, with progressively sharper corners around its four openings](../assets/images/runic/simplify-outline.png){ .docs-shot loading=lazy width=1024 height=406 }](../assets/images/runic/simplify-outline.png)

- **Remove Tiny Details** removes small specks and pinholes. Check that intentional dots and openings survive.
- **Shape Smoothing** softens uneven edges. High values can shrink thin strokes.
- **Clean Up → Curved Edge Geometry** adds detail to curves that look faceted.

For spikes or visible artifacts around tight turns, open **Appearance → Clean Up**. Set **Font Repair** to **Safe** and try **Strong** or **Maximum** if needed. Use **Repair Small Corners** for tiny notches between straight edges. Lower **Corner Threshold** if the repair removes deliberate detail.

=== "Before repair"

    [![Triangular artifacts along the inside curve of a raised glyph](../assets/images/runic/font-repair-before-detail.png){ .docs-shot .docs-shot--compact loading=lazy width=670 height=400 }](../assets/images/runic/font-repair-before-detail.png)

=== "After repair"

    [![The same inner curve with a continuous bevel after font repair](../assets/images/runic/font-repair-after-detail.png){ .docs-shot .docs-shot--compact loading=lazy width=670 height=400 }](../assets/images/runic/font-repair-after-detail.png)

## Wear & Damage

Weathering erodes the geometry. Start with a raised rune or solid outline. A surface ribbon needs positive depth. Finish choosing the font, then enable **Wear & Damage → Weathered Runes**. Inspect the result in **Inscription → Final**.

### Geometry method

| Geometry Method | When to use it |
| --- | --- |
| **Voxel Remesh · Deep Wear** | For deep erosion. Reduce **Voxel Size** for thin strokes and small gaps. Finer detail takes more time and memory. |
| **Subdivision · Light Wear** | For lighter damage that keeps the original mesh connected. Increase **Subdivision Level** for finer detail. |
| **Existing Mesh** | When the mesh already has enough vertices to show the damage. |

The same **Wear Depth** can give very different results. Compare the edges and the openings in the two right-hand columns.

[![Weathering off, subdivision and voxel remeshing at the same wear depth, with a border added in the lower row](../assets/images/runic/wear-methods.png){ .docs-shot loading=lazy width=1500 height=1500 }](../assets/images/runic/wear-methods.png)

### What to weather

With a raised body and a border, choose **Weather → Body and Outline** or **Outline Only**. On a flat rune with a solid border, only the border can wear.

**Link Body & Outline** makes the border follow the body's erosion while keeping its own mesh and material. Turn it off for independent damage. **Smooth Outlines** changes shading only.

[![Two raised runes with weathering off, independent erosion and a border that follows the worn body](../assets/images/runic/wear-linking.png){ .docs-shot loading=lazy width=1500 height=1400 }](../assets/images/runic/wear-linking.png)

Enable **Share Damage on Repeated Runes** to reuse one wear pattern for each distinct glyph. Turn it off for variation between copies, at the cost of more processing time and memory.

### Wear controls

**Wear Depth** sets how much material erodes. **Damage Size** sets the size of the irregularities and **Wear Seed** changes their pattern. Use **Edges Only** to concentrate damage near sharp edges and **Edge Reach** to control how far it spreads.

Wear distances scale with **Rune Size** unless marked **(absolute)**. Check UV seams after deep remeshing. For a shader mask, use the mesh's `runic_wear` point attribute.

## Materials, UVs, and finished meshes

In **Materials & UVs**, assign separate materials to **Faces**, **Sides** and **Outline**. Empty side and border slots use the face material. For a ribbon on a surface, empty sides use the outline material.

### UV layouts

Enable **Materials & UVs → Generate UV Map**, then choose a **UV Layout**.

- **Packed** creates separate islands for texturing or baking. Adjust **UV Margin** and inspect the islands in the UV Editor.
- **Planar · Shared Direction** projects all runes onto one local plane. Set **Projection Plane** to **XY**, **XZ**, **YZ** or **Automatic**.
- **Box Projection** chooses a plane per face. Try it when a planar projection stretches the side walls.

Adjust **Repeat U**, **Repeat V**, **UV Rotation**, **Offset U** and **Offset V** to place the texture. Planar and box projections can overlap.

On a tube, **Outline UVs → Match Layout** uses the main layout. **Along Outline · Length** follows the distance along the border. **Along Outline · Stretch** fits each border into the 0–1 range.

### Triplanar image materials

In **Materials & UVs**, choose an image under **Image for New Material** and click **Create Triplanar Material**. Leave the image empty to try a preview grid. The material blends projections from three axes without changing the UV map.

Use **Assigned Triplanar** to change the image, seam blend, repeat, rotation or offset. Edits affect every object using that material. For export to an application that needs UV textures, bake the result to a UV map first.

### Finishing or removing RUNIC

1. In Object Mode, select the inscription and enable **Viewport**. Resolve any missing surface target first.
2. Choose **Finish → Create Mesh Copy**. The copy uses the current frame at **Final** detail. Other modifiers use their viewport settings.
3. Leave **Hide Editable Source** enabled to hide the original in this view layer and in renders. If the option is unavailable, both objects stay visible. Confirm with **Create Mesh Copy**, then check the materials and UV layers.
4. To edit the inscription again, select the copy and click **Return to Source**. The copy stays in the scene. Make another copy after editing if you need an updated mesh.

[![Finished sword inscription with its face count, assigned material, UVMap and Return to Source button](../assets/images/runic/sword-finish.png){ .docs-shot loading=lazy width=1344 height=815 }](../assets/images/runic/sword-finish.png)

To remove the procedural setup, open the down-arrow menu beside **Render** and choose **Remove RUNIC from Object**. Make a mesh copy first if you want to keep the generated geometry.

## Preview quality and animation

### Draft and Final

In **Inscription**, choose **Draft** to skip wear and reduce wrap, bevel and outline detail while you work. Switch to **Final** to judge surface contact and fine detail. This setting affects all viewport modes, including Rendered. Actual renders and **Create Mesh Copy** use full RUNIC detail.

**Viewport** and **Render** independently switch the RUNIC modifier on or off for each output. Keep **Viewport** enabled for placement checks. Do not keyframe **Draft**. A keyframe or driver on this setting prevents mesh creation.

### Animation

Choose the font, lettering and style before animating. Right-click an animatable value and choose **Insert Keyframe**. You can animate placement, size, depth, wear and UV transforms.

For example, enable **Placement → Taper** on an open path. Keyframe **End Size ×** at 1 on frame 1 and at 0.55 on frame 30. Check the fit at both frames. If **Rune Size** is animated or driven, edit its animation instead of using **Fit Text**.

If an older project shows **Convert RUNIC Animation**, review the warning. **Convert Safe Channels** works on a local copy of the action. Existing destination keys and custom drivers take priority. Check conflicts in the Graph Editor.

## Personal libraries

Open **My Runes** beside **Browse Fonts** or in the creation panel. Turn off **Weathered Runes** before importing a font or changing its keyboard mapping.

An import applies to the active inscription. To add a library without changing an inscription, make an ordinary object active first. **Blender's Undo does not reverse changes saved to My Runes.**

### Importing a font

1. Choose **My Runes → Import Font File** and select an OTF or TTF file.
2. Review the characters. **Keep** and **Ignore** control which symbols appear in the picker and in Random mode. They do not remove characters from the font file.
3. Choose **Text + Symbols** for keyboard input or **Symbols Only** for a library of marks. Enter a name and click **Add to My Runes**.
4. Select the font under **Browse Fonts → My Runes**.

Before choosing **Replace Existing**, check the affected inscriptions. They can be in more than one scene.

### Importing hand-drawn symbols

Choose **My Runes → Import Drawings** and select a PNG, JPEG or TIFF image. RUNIC converts the artwork to monochrome shapes.

| Layout | Use it for |
| --- | --- |
| **Single** | One symbol, including any separate strokes or dots. |
| **Auto Separate** | Individual marks on a page. Increase **Join Nearby** to combine related strokes or lower it to separate neighbours. |
| **Even Grid** | Regular rows and columns. Match **Rows** and **Columns** to the sheet. Reduce **Cell Padding** if strokes are cut off. |

For example, a six-by-six grid gives 36 symbols. The five dots in the first cell below belong to one rune. **Even Grid** keeps them together.

[![Even Grid detects 36 symbols and compares two traces of a five-dot rune](../assets/images/runic/drawings-grid.png){ .docs-shot .docs-shot--compact loading=lazy width=775 height=999 }](../assets/images/runic/drawings-grid.png)

1. Under **Clean the Drawings**, adjust **Ink Detection**. Use **Invert Light and Dark** for pale artwork on a dark page, **Remove Specks** for stray dots and **Close Gaps** for small breaks.
2. In **Advanced**, raise **Trace Detail** to follow the drawing more closely. For noisy edges, try **Image Preparation → Filtered** and **Trace Smoothing** at 0.35.
3. Enable **Compare Outlines** and choose a **Preview Rune**. Check thin strokes, small holes and any marks flagged for review.
4. Review **Keep** and **Ignore** on every page. Enter a name and click **Create Rune Library**. Split large sheets if RUNIC detects more than 256 marks.

### Assigning keyboard keys to drawings

RUNIC assigns keys in import order: **a–z**, then **A–Z**, then **0–9**. Any remaining glyphs are available in **Symbols**.

1. Select an inscription using the hand-drawn font. Turn off **Weathered Runes** on inscriptions using that font. Choose **My Runes → Edit Keyboard Mapping**.
2. Enter a unique, case-sensitive character beside each mark. Leave a key blank to keep a mark in the symbol picker only. **Quick Assign** replaces assignments on all pages and clears entries beyond the preset.
3. Review the lettering preview and click **Save Updated OTF** to save the new library revision.

[![Edit Keyboard Mapping with one case-sensitive key per drawing and a page selector](../assets/images/runic/keyboard-map.png){ .docs-shot .docs-shot--compact loading=lazy width=775 height=999 }](../assets/images/runic/keyboard-map.png)

Changing a key can change existing **Text**. **Symbols** keeps the chosen glyphs. Clearing all assignments converts typed lettering on loaded objects using the font to **Symbols**.

### Renaming, exporting, and refreshing personal fonts

Select an inscription using the font, then open **My Runes**.

- **Rename Font** changes the library name and current filename.
- **Export Current Font** saves a separate copy for other applications. Install that copy and reopen the application after changing a mapping.
- **Refresh Glyph Previews** rebuilds missing previews. To change the traced shapes themselves, import the drawing again.
- **Revert Library Revision** restores the previous revision when available. Review the affected inscriptions before confirming.

### Saved project fonts

If **Verify Project Font** appears, compare the project's font with **My Runes**. When the library is missing or different, **Saved with Project** keeps the packed font and existing lettering. You can still adjust placement and appearance.

| To change the lettering | What to do |
| --- | --- |
| Keep the original symbols | Restore the matching library and choose **Relink**. |
| Use a different revision of the same library | Choose **Use Library Revision**. Compare **Current** and **Proposed** before accepting. This changes the inscription, not the library on disk. |
| Replace an unavailable font | Choose **Browse Fonts**, select another font and check the resulting lettering. |

## Troubleshooting and support

See the [RUNIC FAQ](faq.md) for help with missing symbols, surface fitting, geometry, personal libraries and recovering a hidden inscription.
