# Magic Eye Maker — User Guide

Magic Eye Maker uses a Blender camera view or a depth image to define the hidden shape. A procedural pattern or your own image supplies the visible texture. The 3D effect shifts the spacing between repeats to create the illusion of depth.

## Installation

Magic Eye Maker requires Blender 4.3 or later.

1. Download the universal ZIP or the ZIP for your operating system and processor. Leave the ZIP intact.
2. Open **Edit → Preferences → Get Extensions**. In the upper-right menu, choose **Install from Disk** and select the ZIP.
3. Enable **Magic Eye Maker** if needed. In the 3D Viewport, press `N` and open the **Magic Eye** tab.

## Your first stereogram

### Try Orbit without a camera

The pictures in this guide use a planet, two moons and four stars. You can try the same subject with one PNG.

1. Save the [16-bit Orbit depth image](../assets/images/magic-eye-maker/orbit-depth.png) at its original size. In **Hidden Image**, select **Depth image** and choose the downloaded PNG. Leave **White near** enabled and **Gamma** at 1. The planet should be lighter than the background.
2. The example map has already been processed. To keep its values, turn off **Advanced → Normalize Depth** and **Smooth Depth** for this exercise. Otherwise the add-on may stretch the range or soften edges again.
3. Expand **Export**. Choose a fresh folder, set **X** to 1024, **Y** to 576, **Scale** to 100% and **Format** to PNG. Clear any cropped render border. These dimensions also change the scene's render settings.
4. For the blue and cream example, use the following settings. Set the current scene frame to 1.

| Section | Settings for Orbit |
| --- | --- |
| **Appearance** | **Organic Noise**, **Tidal** palette, **Grayscale** off, **Size** 9, **Detail** 0.65 |
| **Seed** | 617 with the lock closed |
| **3D Effect** | **Pixels**, **Repeat** 79 px, **Strength** 0.145, **Standard** 2×, **Parallel**, **Guide dots** on |
| **Animation** | **Current Frame**, **Motion → Crawl**, **Loop Output Range** on, **Start** 1, **End** 48, **Step** 1, **Loop Count** 1 |

After setting the values, click **Preview Stereogram**. Switch to **Depth** and find the rings crossing the planet. In **Pattern**, check that the texture repeats cleanly. Return to **Stereogram**, then click **Export**.

Choose **Open Last Folder**. At frame 1 the PNG is named `stereogram_0001.png`. To keep several experiments, change folders or rename the first result before exporting the same frame again.

[![Orbit stereogram in the Blender viewport with the locked seed and 3D Effect controls](../assets/images/magic-eye-maker/orbit-live.png){ .docs-shot loading=lazy width=1196 height=881 }](../assets/images/magic-eye-maker/orbit-live.png)

This screenshot uses the original camera scene. The exercise above uses a copy of its processed depth. Open any screenshot to see the controls at full size.

### Use your own scene

Frame a few large shapes with an active camera. Place one in front of another and leave space around their silhouettes. Start with a simple background and a modest resolution such as 960 × 540.

Choose **Hidden Image → Scene**, click **Auto Fit**, set **Falloff** to **Linear** and **Gamma** to 1. For a still, choose **Animation → Current Frame** and **Motion → Static**. Start with **Organic Noise** and **Standard** quality. Click **Preview Stereogram**, check **Depth**, then adjust the pattern. See [Hidden Image](#hidden-image) if the subject is flat or clipped.

## Live preview

The preview opens over the 3D Viewport where you started it. Use the selector beneath **Refresh Depth** to inspect the same result in four ways. The **X** beside it closes the preview so you can edit the scene.

| View | What to check |
| --- | --- |
| [Stereogram](../assets/images/magic-eye-maker/orbit-stereogram.png) | The finished picture. Look for a stable 3D shape at the intended display size. |
| [Depth](../assets/images/magic-eye-maker/orbit-depth.png) | The depth used to generate the stereogram. Check that separate objects have different shades and that the rings still have edges. |
| [Pattern](../assets/images/magic-eye-maker/orbit-pattern.png) | The tiled texture before displacement. Check for seams, large blank areas or missing layers. |
| [Reveal](../assets/images/magic-eye-maker/orbit-reveal.png) | A blend of depth and the result that shows where the subject sits. This is a visual aid. |

**Export** always saves the stereogram, including when you are inspecting **Reveal**, **Pattern** or **Depth**. To save inspection images, use [Save Preview Maps](#save-preview-maps).

[![Reveal makes the rings, two moons and stars visible over the organic pattern](../assets/images/magic-eye-maker/orbit-reveal.png){ .docs-shot loading=lazy width=1196 height=881 }](../assets/images/magic-eye-maker/orbit-reveal.png)

### When to use Refresh Depth

- **Adjust a still.** Leave **Live changes** enabled and try a palette, **Size**, **Strength** or **Repeat**. Pause after dragging a slider. The preview reuses the current depth when possible. Turn live updates off to make several edits before clicking **Preview Stereogram** again.
- **Change the subject.** After changing geometry, the camera, visibility, frame, render size, Mist range, source file or object targets, click **Refresh Depth**. This forces a new capture or file read. Use it when you see **Depth changed** or suspect an old result.
- **Check an animation.** Close a playing loop with **X**, then open a still to make live edits. Run **Preview Animation** again to rebuild the loop.

The viewport fits the picture to the available area. Open the exported image at its intended size to judge fine texture and viewing comfort.

<span id="depth-map-viewport"></span>

## Hidden Image

<span id="fit-mist-range"></span><span id="depth-controls"></span><span id="preview-mist-and-normal-view"></span>

### Camera depth and Mist

In **Scene** mode, Magic Eye Maker uses Blender's Mist pass to measure distance. **Auto Fit** considers the bounds of render-enabled objects in the current camera view. It sets **Start** and **Length** for the current frame, preserving **Gamma** and **Falloff**. A shared or read-only World is copied before Auto Fit changes it. Manual edits to a shared World's range can affect other scenes that use it.

| Control | How to use it |
| --- | --- |
| **Start** and **Length** | Start is the near distance. The far end is Start plus Length. For subjects from 4 m to 10 m, start just below 4 m and cover a little more than 6 m. |
| **Falloff** | Begin with Linear. Quadratic and Inverse Quadratic change how depth is distributed across the range. |
| **Gamma** | At 1 the mapping stays neutral. Below 1 lifts midtones, above 1 darkens them. Fix clipped distances first. |
| **View Mist** and **Exit Mist** | Inspect the camera's Mist response in the viewport and return to normal shading. The viewport can approximate Gamma and smoothing. Use the finished preview's **Depth** view for final mapping. |

Auto Fit cannot tell which surfaces are hidden behind others. Check the fitted result when a distant background, transparency, render-only modifier or moving camera is involved. For moving scenes, inspect several frames and choose a range covering the whole motion.

### Object Depth

1. Close the preview, select an object and open **Hidden Image → Scene → Object Depth**.
2. Click **Add Active Object**. Use one entry per object. If the slot is empty, pick the target from the list. Click **Refresh Depth** after changing the targets.
3. Inspect **Depth** while adjusting **Offset**. Try +0.05 to bring a surface nearer or −0.05 to move it farther away. The object's actual position stays the same. Remove the row with **X**.

[![The Ringed planet selected for a positive depth offset in the Orbit camera view](../assets/images/magic-eye-maker/orbit-object-depth.png){ .docs-shot loading=lazy width=1196 height=881 }](../assets/images/magic-eye-maker/orbit-object-depth.png)

Offsets apply to the first surface visible along each camera ray. An offset on the planet does not affect the ring in front of it. Values stop at the ends of the depth range. This step uses evaluated viewport geometry and a perspective or orthographic camera. Transparent materials, volumes, instances and differences in viewport and render visibility can change the outline. Test at a smaller resolution if the extra ray checks take time.

### Depth image

Select a grayscale PNG, TIFF or EXR from disk. No camera is required. A single-channel 16-bit PNG is a good starting point for smooth gradients. Ordinary colour images are converted to brightness. For EXR, put finite depth values in the first colour channel. A file supplies one depth image across the sequence.

The image is resized to fill the output. Match its aspect ratio to the final pixel dimensions, including any cropped border. If dark areas should come forward, turn off **3D Effect → White near**. The equivalent control for a camera source is **Invert**, enabled by default.

[![Orbit depth PNG loaded from a saved project, with White near enabled and the Depth view selected](../assets/images/magic-eye-maker/orbit-depth-image.png){ .docs-shot loading=lazy width=1196 height=881 }](../assets/images/magic-eye-maker/orbit-depth-image.png)

The red field in this screenshot shows a valid project-relative path. If a file fails to load, [check the file location](faq.md#why-is-the-path-red).

<span id="rendered-depth-only"></span>

### Fine-tune depth

**Advanced → Normalize Depth** spreads the available range across the full scale. Turn it off to preserve an already calibrated map. For a distance EXR outside 0–1, enable it and check the near direction. A completely flat image has no range to recover.

**Smooth Depth** softens jagged depth edges. Start with a small **Radius**, then check thin features. **Strength** changes the stereogram without changing the depth map.

<span id="pattern-sources"></span><span id="organic-noise"></span><span id="graphic-motifs"></span><span id="noise"></span>

## Appearance

Use the picture buttons or the source menu to choose a pattern. Switch to **Pattern** while adjusting it, then **Stereogram** to check the effect. Small, varied details with clear tonal differences usually make the subject easier to see.

| Source | What changes the pattern |
| --- | --- |
| **Organic Noise** | **Size** sets the scale of the ink-like regions. **Detail** adds smaller features. Try Tidal with Size 9 for Orbit. |
| **Graphic Motifs** | Choose Pebbles, Dashes or Chips under **Shape**. Raise **Density** to fill gaps. The first palette colour forms the background. |
| **Noise** | Set **Cell Size**, then try Cells, Weave, Lines, Waves or Checker with **Style Strength**. Use **Grayscale** and **Gray Levels**, a palette or **RGB Noise**. RGB Noise hides the texture-style controls. |
| **Image Pattern** | Use a picture, movie or numbered sequence, or combine multiple sources in layers. |

The colour swatches select Tidal, Studio, Clay, Candy, Forest and Sunset. The **Palette** menu has more choices. Select **Custom** to add, edit or remove colours. An empty list uses the default colours. Turn off **Grayscale** to see the colours.

For **Noise** and **Image Pattern**, **Look** applies a treatment to the visible texture. **Soft** lowers contrast, **Graphic** sharpens it, **Retro** reduces colour steps, **Organic** softens colours, **Minimal** simplifies detail and **Noisy** adds texture. Choose **None** to inspect the original.

<span id="look-preset"></span>

### Compare and save looks

Try **Graphic Motifs → Pebbles** with the **Clay** palette and **Strength** 0.12. Compare it with the [original Orbit stereogram](../assets/images/magic-eye-maker/orbit-stereogram.png). The same depth can support very different surface patterns.

[[![Orbit rendered with clay-coloured pebble motifs and guide dots](../assets/images/magic-eye-maker/orbit-motifs.png){ .docs-shot loading=lazy width=1024 height=576 }](../assets/images/magic-eye-maker/orbit-motifs.png)](../assets/images/magic-eye-maker/orbit-motifs.png)

- **Seed** fixes the random variation. Keep the lock closed to compare settings. The circular arrows choose a new seed and lock it. An unlocked **Preview Stereogram**, **Preview Animation** or **Save Preview Maps** can pick a fresh seed. Export uses the resolved number. A value of −1 requests a new number, which then appears in the field.
- **Appearance → Saved Looks → Save** adds the current settings to the scene. Name the entry and save the Blender file. Select a look and click **Apply** to recall it. The trash icon removes the selected entry.
- **Export** inside **Saved Looks** writes the current appearance and stereo settings to JSON. **Import** applies a compatible Magic Eye Maker look and adds it to the list. Looks include custom colours, seed value, strength, sizing, quality, viewing and guide dots. The lock state, source images, layers, depth setup, camera, animation and output paths stay with the receiving project.

[![A two-colour custom palette and the Save, Apply, Import and Export controls for saved looks](../assets/images/magic-eye-maker/orbit-looks.png){ .docs-shot loading=lazy width=1196 height=881 }](../assets/images/magic-eye-maker/orbit-looks.png)

### Image Pattern and layers

1. Choose **Image Pattern**. Pick a Blender image under **Single Image** or use the folder button. **Preserve Aspect** keeps its proportions while tiling.
2. Use **Add Layer Images** to load several files or **Add Empty Layer** to pick an existing Blender image. As soon as any layer has an assigned image, the list takes priority. Clear all assignments to return to Single Image.
3. Select a row to change its image and the **X** and **Y** offsets below the list. Offsets are measured in pixels and wrap around. The up and down arrows reorder layers.

[![Two image layers in Overlay mode with the selected image and X and Y offsets below the list](../assets/images/magic-eye-maker/orbit-images.png){ .docs-shot loading=lazy width=1196 height=881 }](../assets/images/magic-eye-maker/orbit-images.png)

| Layer Mode | Result |
| --- | --- |
| **Stack Bands** | Splits the height into horizontal bands, one per assigned image. |
| **Tile Bands** | Repeats the group of bands down the picture. |
| **Overlay** | Places later layers over earlier ones. **Overlay Opacity** controls the layers after the first. **Image Background** shows through transparent areas. |

The stereogram is flattened to RGB. Check a pattern with transparency in **Pattern** before judging the hidden shape.

### Movies and numbered images

Select a Blender **Movie** or **Image Sequence** source to see **Image Frames**. **Static** starts at source frame 1. **Scene Frame** follows the current or exported frame number. **Frame Offset** shifts that selection and **Loop Movie/Sequence** wraps it over the available duration.

For a sequence beginning with `cloud_1001.png`, the selected file is source frame 1. At scene frame 1 with offset 0, you get `cloud_1001.png`. With offset 2 you get `cloud_1003.png`. Use continuous numbering. Check missing files before an export.

Image playback, pattern movement and camera depth have separate controls. To animate only a movie texture, choose **Scene Frame**, set **Motion** to **Static** and keep the hidden depth fixed.

<span id="advanced-settings"></span><span id="final-stereogram-only"></span>

## 3D Effect

**Strength** changes the apparent relief. Begin near 0.15. If edges split, try 0.10 before increasing quality. **Sizing** sets the spacing of the repeating strip.

| Sizing | Choose it when | Example |
| --- | --- | --- |
| **Pixels** | You need a specific **Repeat** width in output pixels. | 79 px produces about 13 repeats across 1024 px. |
| **Screen** | You want a similar number of repeats at different resolutions. | **Repeats** 16 across 1920 px gives 120 px per repeat. |
| **Print** | The physical distance on paper matters. | 20 mm at 300 DPI gives 236 px per repeat. |

**Quality** controls the internal sampling. Choose **Draft** 1× for a quick test, **Standard** 2× for general use or **High** 3× for a smoother final. **Custom** exposes **Samples** and **Reduce Banding**. With Reduce Banding on, sampling is at least 2× even when Samples is 1. Output dimensions stay the same.

### Viewing the result

Choose the viewing method before exporting. **Guide dots** adds two alignment marks at the top of the finished image. Turn it off and export again to make a clean copy.

- **Parallel** — look past the picture as if focusing on something farther away. Let the dots overlap in the middle, then notice the texture around them.
- **Cross-eyed** — choose this mode first, then focus slightly in front of the picture until the middle pair overlaps. The add-on adjusts the spacing for this method.

Keep the image level. If the dots feel too far apart, reduce the display size or the repeat width. Take a break if viewing becomes uncomfortable. **Reveal** lets you check composition without needing to fuse the pattern.

### Print size

Set the final pixel dimensions in **Export** first. For a print 10 inches wide at 300 DPI, use 3000 pixels across. Select **Print**, enter **Repeat (mm)** and **DPI**, then check the displayed pixels per repeat. If the width limits the repeat, increase resolution or reduce the requested repeat.

[![Print sizing at 20 millimetres and 300 DPI gives 236 pixels per repeat, with Custom quality controls visible](../assets/images/magic-eye-maker/orbit-print.png){ .docs-shot loading=lazy width=1196 height=881 }](../assets/images/magic-eye-maker/orbit-print.png)

PNG and TIFF carry the DPI setting in Print mode. Print at actual size with page fitting off. A short test strip printed at that size lets you check spacing before committing to the full print.

<span id="pattern-animation"></span>

## Animation

Choose **Animation → Animation Range**. The top **Export** button changes to **Sequence**. **Start**, **End** and **Step** belong to Magic Eye Maker. They can differ from Blender's timeline. **Step** 2 samples every other frame and preserves the original frame numbers.

### Decide what moves

| What changes? | Settings |
| --- | --- |
| Only the visible pattern moves | Use **Static Depth** for a scene. **Frame** −1 takes the first output frame. A value of 0 deliberately uses frame zero. A **Depth image** already supplies a fixed map. |
| The subject or camera moves | Choose **Per Frame** depth. Start with **Range → Fixed Mist** and fit a range that covers the entire shot. This skips frame-by-frame normalization. |
| Each frame needs a separate contrast stretch | Choose **Per Frame** depth and **Range → Per frame**, then enable **Advanced → Normalize Depth**. Check for changes in apparent depth between frames. |
| A movie or numbered pattern changes | Choose **Image Frames → Scene Frame**. Set **Motion** independently to move the texture as well. |

Under **Motion**, **Static** holds the pattern in place. **Jump** changes the procedural variation or jumps the image by an offset each frame. **Flow** drifts smoothly, **Crawl** moves horizontally and **Scroll** moves vertically. For free movement, adjust **Speed** and **Amount**. For a repeating Flow, Crawl or Scroll, use **Loop Output Range** and a whole **Loop Count**. Flow also uses **Amount** when looped.

### Make a two-second Orbit loop

1. Use **Start** 1, **End** 48, **Step** 1. For the stationary camera scene select **Static Depth**, **Frame** −1. With a depth PNG, skip that setting.
2. Choose **Crawl**, enable **Loop Output Range** and set **Loop Count** to 1. The panel reports **48 frames · closes at 49**. The next sample would repeat the first, so export only 1–48.
3. Set **Frames** to 48 and **FPS** to 24. Click **Preview Animation**. The preview starts at Start, caches up to the requested sample count and plays repeatedly. A shorter preview can wrap before the motion completes a cycle.
4. Close playback with **X**. Choose a new folder and click **Sequence** or **Export Sequence**. Import the numbered images at 24 fps in your video editor for two seconds of playback.

[![Orbit animation range from frame 1 to 48 with Static Depth, Crawl, one cycle and a 24 fps preview](../assets/images/magic-eye-maker/orbit-loop.png){ .docs-shot loading=lazy width=1196 height=881 }](../assets/images/magic-eye-maker/orbit-loop.png)

**Frames** and **FPS** control preview playback. The export uses the full sampled range. Preview accepts 2–120 frames at 1–60 fps, subject to a 384 MiB cache check. Reduce **Frames** or **Scale** if the preview is too large. Restore the final scale before export.

Looping affects pattern motion. Your geometry, camera, animated images and other scene animation need their own matching loops. For a stepped example, Start 1, End 48 and Step 2 export 1, 3, …, 47. The next sample still falls at 49.

<span id="output-and-frames"></span>

## Export and recovery

Pick a **dedicated output folder**. Matching previous outputs can be overwritten. With a saved Blender project you can use `//Orbit-Exports/` beside the blend file. For an unsaved scene choose an absolute path. An empty field uses the scene's render output location. If that is empty too, look for `MagicEyeOutput` under Pictures or your home folder.

The dimensions shown below **X**, **Y** and **Scale** include Blender's resolution percentage and any render border with cropping enabled. Check those numbers before a long job. **Format** lets you choose PNG, TIFF or lossless WebP directly. **Blender** follows the scene for PNG, TIFF, Targa, BMP and WebP. Other formats, including JPEG and video, fall back to PNG. Keep the original lossless images.

[![Exporting a 1024 by 576 PNG to a project-relative folder with the Advanced controls open](../assets/images/magic-eye-maker/orbit-export.png){ .docs-shot loading=lazy width=1196 height=881 }](../assets/images/magic-eye-maker/orbit-export.png)

| Action | What it saves |
| --- | --- |
| **Export** or **Export Stereogram** | One finished image at the current frame, for example `stereogram_0001.png`. |
| **Sequence** or **Export Sequence** | A numbered image per sampled frame and a matching verification file, such as `stereogram_0001.png.mem.json`. |
| **Export Variations** | 2–100 versions of the current frame with consecutive seeds, such as `stereogram_0001_seed_617.png` and `stereogram_0001_seed_618.png`. The action appears for procedural patterns and for Image Pattern with Jump or Noisy. |
| **Save Preview Maps** | Current-frame inspection images. This also opens the still preview. |

**Open when finished** opens the folder after a successful job that recorded files. **Open Last Folder** returns to the last recorded destination. An ordinary in-memory preview leaves the previous destination in place.

<span id="output-files"></span>

### Save Preview Maps

Click **Export → Save Preview Maps** for a single set. Enable **Advanced → Save preview maps** to write them on **Preview Stereogram** and **Refresh Depth** too. Live slider updates, animation playback and final exports do not automatically write a set of maps.

| Example at frame 1 | Contents |
| --- | --- |
| `PatternPreview/pattern_0001.png` | Tiled visible texture before stereo displacement. |
| `ProcessedDepthPreview/processed_depth_0001.png` | Processed depth, including active adjustments. **Advanced → 16-bit depth PNG** changes only this file's precision. |
| `DepthMaps/depth_0001_raw_.exr` | Original camera Mist data when available. A depth image supplies no camera EXR. |

Repeated map saves can replace earlier maps. **Remove Temp Files** cleans the unique scratch folder created for the job. Leave it on for normal use. The saved maps and completed pictures remain.

### Stop and resume a sequence

Press `Esc` or click **Cancel** while a job runs. The current calculation or render may take a moment to finish. Completed images stay on disk, and Blender returns to the original frame and subframe. Sequence samples use whole frames.

Keep each `.mem.json` file beside its image. Return to the same folder, restore the range, inputs and seed, enable **Resume verified frames** and start **Sequence** again. Magic Eye Maker checks processed depth, pattern, stereo settings and file contents. It can recapture depth while verifying work. Changed, missing or damaged results are rebuilt.

For example, after stopping Orbit with two complete frames, resuming the 48-frame job can show **Saved 46 • Reused 2**. Disable resume to recalculate every frame. Use another folder if you want to keep the old sequence.

### Protect your source files

Magic Eye Maker checks planned filenames before saving. If an export would replace a depth image, pattern, assigned layer or input sequence file, it stops before writing any output, even if the conflict is on a later frame. The check includes maps, variations and verification records. Keep sources and results in separate folders. The check protects active inputs. It does not archive previous exports.

## Finding controls from older versions

| Earlier control | Where to find it |
| --- | --- |
| **Depth Map / Viewport → Fit Mist Range** | **Hidden Image → Scene → Auto Fit**. Use **Depth image** for an existing map. |
| **Preview Mist / Normal View** | **View Mist / Exit Mist** for the camera source. Close the finished preview separately with **X**. |
| **Preview** wrote inspection files | **Preview Stereogram** shows the finished image. Use **Save Preview Maps** to write inspection files. |
| **Pattern Width**, **Stereogram Depth Strength** and **Stereogram Smoothing** | **3D Effect → Sizing → Pixels → Repeat**, **Strength** and **Quality**. **Custom** exposes manual samples and banding controls. |
| **Depth Inversion** and **Normalize Depth** | **3D Effect → Invert** or **White near**, and **Advanced → Normalize Depth** where the selected depth mode allows it. |
| **Generate**, **Output and frames**, **Latest Outputs** | Choose a range in **Animation**, check **Export**, then use **Export** or **Sequence** and **Open Last Folder**. |
| **Acceleration** and **16-bit Depth Preview** | **Advanced → CPU** and **16-bit depth PNG**. Start with **Auto** for CPU. |

Older projects with manual quality settings open with **Custom** selected. **Shape Pattern** settings become **Graphic Motifs**. Save a copy of an older project, then check its palette, seed, Gamma and loop count before saving over the original.

## Troubleshooting and support

See the [Magic Eye Maker FAQ](faq.md) for help with viewing, live preview, animation, blocked exports and reporting a problem.
