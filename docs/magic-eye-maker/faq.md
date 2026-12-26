# Magic Eye Maker — FAQ

## Viewing and depth

### How do I see the picture?

Try the [Orbit example](../assets/images/magic-eye-maker/orbit-stereogram.png) at a comfortable size. It uses **Parallel** viewing. Look through the screen and let the two dots overlap until a stable middle dot appears. Keep your gaze relaxed while you notice the shapes. [Reveal shows where to look](../assets/images/magic-eye-maker/orbit-reveal.png). Take a break if it feels uncomfortable.

If you prefer to focus in front of the image, choose **Cross-eyed** under **3D Effect → Viewing** and generate a new result for that method.

### I can see the subject in Reveal but the stereogram looks flat. What should I change?

Check **Depth** first. If the subject is clear, try **Organic Noise**, a contrasting palette, **Screen** sizing with 12–16 repeats, **Strength** around 0.12 and **Guide dots** on. If it's still hard to see, try viewing the image at a smaller size. Keep the seed locked while testing. Reveal blends the depth image into the picture, so it can show a subject even when the stereogram is hard to see.

### What do the Check result messages mean?

| Message | First thing to try |
| --- | --- |
| **Flat depth** | Inspect Depth. Refit the camera range or check that the depth image contains distinct shades. |
| **Few repeats** | Reduce Repeat in Pixels or Print, or raise Repeats in Screen mode. Fewer than six repeats triggers this check. |
| **Little pattern detail** | Add contrast or smaller features. Check for empty bands in Pattern. |
| **Large shifts** | Lower Strength. If the depth has jagged transitions, try a little Smooth Depth. |

These checks are estimates. **Depth and pattern checked** means no obvious issue was detected. Judge the exported image at its intended size.

### Why is Depth solid black, white or almost featureless?

For a scene, select the active camera, frame the subject and click **Auto Fit**. Begin with **Falloff → Linear** and **Gamma** 1. Check **Start** and **Length**, then **Refresh Depth**. A distant plane can use up most of the range. Tighten the range around the important objects.

For a depth image, check the file on its own. Use **Normalize Depth** if it has a narrow range of shades. A uniform image cannot create depth. If the source is an EXR, check that the first colour channel contains valid depth values.

### Why is the hidden form inside-out?

Check that the viewing method matches the way you are looking. For a camera source, toggle **3D Effect → Invert**. For a depth file, enable **White near** for a light foreground or disable it for a dark foreground. Check **Depth** again before changing Strength.

### Why does Strength do nothing in View Mist or Depth?

**Strength** adjusts the spacing in **Stereogram** and the exported picture. **View Mist** inspects camera distance. **Depth** shows the processed source after mapping, smoothing and applicable object edits. Use the Stereogram view to judge Strength.

### Why do View Mist and the processed map look different?

The temporary viewport view can show an approximation of falloff, Gamma and smoothing, or raw Mist if those effects are unavailable. Normalization, inversion and object edits are easiest to check in **Depth**. Save the processed PNG to inspect it independently.

### Why does my imported depth image look stretched or softer?

Match the source and effective output aspect ratios. The image is resized to fill the output. For an already processed PNG, try **Gamma** 1, **Normalize Depth** off and **Smooth Depth** off. A saved 16-bit map rounds the original depth values, so reusing it can give small pixel differences from the camera result.

### Why does Object Depth affect only part of an object?

It adjusts visible first hits. Anything behind another surface stays hidden. Use a perspective or orthographic camera, keep a single row for each target and click **Refresh Depth** after assigning it. Check viewport and render visibility, instances, transparent objects and volumes if the edges differ. A surface near the limit may already be as close as it can get.

## Live preview

### Why is Live changes missing or not responding?

Open **Preview Stereogram** in the viewport you want to use. Close any playing animation first. If the panel says **Depth changed**, click **Refresh Depth**. Wait for the current job to finish, then turn on **Live changes**. Pause briefly after editing and choose a view that shows the change. Palette changes are invisible in Depth.

### When should I refresh instead of previewing again?

**Refresh Depth** forces the camera or depth file to be read again. Use it after changes to the scene, frame, visibility, camera, resolution or depth targets. For an externally edited pattern, reload the source image in Blender first. Refreshing depth alone cannot reload a stale Blender image.

### Why did the preview disappear?

The overlay belongs to the viewport and scene that opened it. Opening a preview elsewhere replaces the previous one. Loading a file, Undo, Redo or disabling the add-on clears the overlay. The separate **View Mist** helper also exits on save or an ordinary render. Reopen the view you need.

### Why doesn't the export show the Reveal view?

The finished stereogram is the expected export. **Reveal** is a viewing aid. For the plain repeating pattern and processed depth, use **Save Preview Maps**. If the finished image looks like an ordinary texture, check [viewing and depth](#viewing-and-depth).

### The saved result looks different from the preview. What should I compare?

Check the original file at 100% for pixel detail. The viewport scales the picture to fit. Confirm the frame, seed, viewing mode, dimensions, quality and input images. An unlocked preview can choose a new seed. A sequence starts at **Start**, even if you previewed another frame. For the closest comparison, lock the seed, refresh, then export the same still as PNG without changing settings.

## Camera and rendering

### Why does Auto Fit find no objects or change my World?

Check the active camera, clipping distances, render visibility and excluded collections. Auto Fit looks for render-enabled bounds in the camera view at this frame. It can create a World or make a local copy before setting its Mist distances. Refit after reframing. Check the full range manually for animation.

### Why does Workbench switch to Eevee?

Workbench lacks the Mist pass needed for camera depth. Magic Eye Maker temporarily uses Eevee and restores Workbench afterwards.

### Why are compositor effects or File Output nodes skipped?

The add-on isolates its temporary Mist view and depth capture so effects cannot alter the source or write unrelated files. It restores the scene's setup afterwards. Ordinary Blender renders still use your compositor. There is no need to remove your effects.

### Why is my ordinary Blender render blank or different from the camera?

Check whether Video Sequencer strips replace the scene render. Magic Eye Maker temporarily bypasses sequencer output for camera depth and restores it afterwards. A **Sequencer bypassed for depth** notice describes that step. Try a normal render separately to isolate the cause.

### Why did depth capture fail or produce no EXR?

For a camera, check that Blender can complete a render, its temporary location is writable and enough space is available. Use **Refresh Depth** and inspect the console for render errors.

If the preview succeeded but you expected an EXR on disk, click **Save Preview Maps** with **Scene** selected. A file-based depth input has no camera EXR to save.

## Patterns and looks

### Why do letters, faces or other details stretch or split?

The depth effect changes the spacing between repeats. Sharp depth changes can split recognisable features. Lower **Strength**, soften abrupt depth edges slightly or try a texture with smaller, less recognisable details. Check **Pattern** for seams already present in the source.

### Why does the result look rough, grainy or stepped?

Compare Pattern and Depth separately. If the grain is in Pattern, try a finer cell size or turn off **Noisy**. If the stepping is in Depth, check the range, source precision and smoothing. For rough displacement in the finished image, try **Standard** or **High** quality. **Custom → Reduce Banding** enforces at least 2× sampling. Avoid lossy recompression.

### Why is Single Image ignored or a layer missing?

An assigned layer takes priority over Single Image. Clear all layer assignments to restore it. For a missing layer, check the selected image, layer mode, order and alpha. In **Overlay**, later rows cover earlier ones. Reduce **Overlay Opacity** to see lower layers. Select a row to find its image and wrapped **X** and **Y** offsets below the list.

### Why are some palette, seed or variation controls missing?

Turn off Grayscale for colour. With Noise, select **Palette** instead of **RGB Noise** for palette controls. With Image Pattern, the seed and variation controls appear for **Jump** motion or the **Noisy** look. A plain image has no random variation to shuffle.

### Why did the pattern change after saving maps?

With the seed unlocked, explicit previews, animation previews and **Save Preview Maps** can choose a new number. Lock the seed before comparing results or saving matching maps. Shuffle chooses a different number and closes the lock. To recreate a variation, enter the number following `_seed_` in its filename.

### Why did my saved look load without its images?

A look stores appearance and stereo settings, including custom colours and the seed value. It leaves the receiving project's images, layers, animation, depth and output settings in place. Relink your own assets and check the seed lock. Select a saved look and click **Apply** before exporting that look to JSON. Export writes the current controls.

### Why is my look JSON rejected?

Use **Appearance → Saved Looks → Import** and select a file exported from **Saved Looks**. A sequence's `.mem.json` file is for resuming an export, not for importing a look. If the look file was edited or is incomplete, export it again.

## Animation

### Why is the movie or image sequence frozen or missing a frame?

Choose **Image Frames → Scene Frame**. Check **Frame Offset**, **Loop Movie/Sequence**, the source path and the numbered files. The selected sequence file counts as source frame 1, even if its name ends in 1001. A missing file in the middle can still stop a loop. For predictable frame selection, use a continuous numbered sequence.

### Why is the subject frozen while the pattern moves?

**Static Depth** reuses one camera capture. Choose **Depth → Per Frame** for moving geometry or a moving camera. A **Depth image** supplies a single map. Motion changes the visible pattern independently.

### Why does pattern animation look stationary?

Check **Motion**, range length, **Speed** and **Amount** or **Offset** where visible. With **Loop Output Range**, use a nonzero **Loop Count**. **Same phase each frame** means the samples keep landing at the same point in the cycle. Try one cycle over 48 frames with Step 1. Tiny shifts can also round to the same pixel.

### Why is there a jump at the loop boundary?

Preview the entire range. A short preview can restart partway through the cycle. For Flow, Crawl or Scroll, use **Loop Output Range** and check the closing frame shown in the panel. If 1–48 closes at 49, play only 1–48. Make the camera, subject and any source movie loop separately. **Jump** deliberately changes the pattern abruptly.

### Why does depth pulse during animation?

Independent normalization can stretch a different distance range on every frame. Use **Per Frame** depth with **Fixed Mist** and a manually checked range that contains the motion. In this mode the Normalize Depth switch is hidden. Use **Static Depth** if only the pattern moves.

### Why does Preview Animation start on the wrong frame or end early?

It starts at the add-on's **Start**, samples by **Step** and plays up to **Frames** samples. A still preview uses the current scene frame, with the chosen Static Depth frame if applicable. **Frame** −1 means the first output frame. Zero is a valid frame. The preview FPS affects playback only.

### What does the 384 MiB warning mean?

The requested preview exceeds the cache limit. Reduce **Frames** or **Scale**. Halving both pixel dimensions cuts the pixel count to a quarter. Lowering FPS alone leaves the same number of frames in memory. Restore the desired output scale before saving the sequence.

## Saving and recovery

### Why is the path red?

A project-relative path can appear red even when it works. Save the blend file first. A path such as `//Orbit-Exports/` is relative to that file. Check the actual folder with **Open Last Folder** after export. If an input fails to load or the location is uncertain, use the folder picker to choose an absolute path. Recheck paths after moving a project.

### Why does the add-on say “Choose a different output folder”?

A planned filename would overwrite a source image. This can be a depth file, pattern, layer or even an unused member of an input sequence. A collision on a later frame can block the entire job before frame 1. The check also covers preview maps, variations and sequence records.

For example, if you load `ProcessedDepthPreview/processed_depth_0001.png` as depth and save maps back to the same location, the input is at risk. Choose a fresh export folder. For a preview without map writes, turn off **Advanced → Save preview maps**. Previous output files that are not active sources can still be replaced.

### Where did my files go? Why do some maps look old?

Use **Open Last Folder** after saving. With a blank folder field, check Blender's render location. A normal preview can leave the previous folder unchanged. **Export** and **Sequence** save finished pictures. Click **Save Preview Maps** at the frame you want to inspect. Earlier maps can remain alongside newer stereograms. Use separate folders when comparing runs.

### Why did JPEG or a video setting produce PNG files?

Lossy compression can break the small matching details. Unsupported Blender formats fall back to PNG. The add-on exports animation as numbered images. Assemble them at the intended frame rate in an editor. Retain the original lossless sequence.

### Why do I see dots in the export or the wrong size on paper?

**Guide dots** are part of the saved picture. Disable them and export again for clean artwork. For printing, choose **Print** sizing and PNG or TIFF, check the displayed pixels per repeat, then print at actual size. A printer's fit-to-page option changes physical spacing.

### What are the temporary folders and .mem.json files?

**Advanced → Remove Temp Files** cleans up temporary data after a job. Keep the `.mem.json` files beside the sequence images if you want to resume. If you remove one, that frame is rendered again.

### What happens if I cancel an export?

Press `Esc` or click **Cancel** once. The current calculation or render may take a moment to finish. Completed frames and their verification files stay on disk, so you can resume later. Blender returns to the original frame and subframe.

### Why is resume calculating again instead of skipping straight to the next frame?

**Resume verified frames** rechecks the depth, pattern, settings and saved image contents. That can require a depth capture. Use the same folder, seed and inputs. Missing, changed or damaged files are rebuilt. On completion, **Saved** counts new work and **Reused** counts verified frames. See [how to resume a sequence](user-guide.md#stop-and-resume-a-sequence).

## Installation and speed

### How do I fix WinError 5 during an update?

Save your work and close all Blender instances. Reopen one fresh instance and retry **Install from Disk**. If access is still denied, check that you can write to the extension location. Before removing an old installation, preserve any personal files stored inside it by older versions. Keep your projects and output folders intact.

### Why is the first preview slow? Is the GPU being used?

Camera depth uses Blender's renderer, but the stereogram itself is calculated on the CPU. Leave **Advanced → CPU** on **Auto** for normal use. The first run can take longer while the calculation is prepared. Compare later previews at the same resolution before changing this setting.

For faster trials, lower **Scale**, try **Draft**, shorten animation previews and use **Static Depth** for a stationary subject. Object Depth adds per-pixel visibility checks. Return to the target size and quality for the final export.

## Support

### What should I include in a bug report?

Include your Magic Eye Maker and Blender versions, OS and processor type, render engine, depth and pattern sources, seed, dimensions and scale. For animation, include the range, Step, depth mode and motion settings. List the steps, expected result, actual result and exact error text.

For visual problems, include a screenshot of the panel, an exported stereogram and the [inspection maps](user-guide.md#save-preview-maps) if you can share them. For capture or installation errors, include the relevant console lines. Remove private paths or artwork before sending.
