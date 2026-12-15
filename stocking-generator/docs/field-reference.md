# Field Reference {#field-reference}

<table>
  <thead>
    <tr>
      <th>Field</th>
      <th>Description</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><code>UI Language</code></td>
      <td>Selects the editor UI language.</td>
    </tr>
    <tr>
      <td><code>Body</code></td>
      <td>
        Sets the source body used for stocking mesh and mask generation. The source renderer must have a valid mesh.
        <table>
          <thead>
            <tr>
              <th>Parameter</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><code>Skinned Mesh Renderer</code></td>
              <td>The source body renderer. Rigs other than Humanoid bones are not guaranteed to work. This field is required.</td>
            </tr>
          </tbody>
        </table>
      </td>
    </tr>
    <tr>
      <td><code>Material</code></td>
      <td>
        Configures the material used for the generated stocking and the generated main color texture.
        <table>
          <thead>
            <tr>
              <th>Parameter</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><code>Preset</code></td>
              <td>Selects a color preset. Available presets are <code>Custom</code>, <code>Black</code>, <code>Brown</code>, <code>White</code>, <code>Navy</code>, and <code>Wine</code>.</td>
            </tr>
            <tr>
              <td><code>Material</code></td>
              <td>The source material copied for the generated stocking. This field is required unless the preset successfully loads the default material.</td>
            </tr>
            <tr>
              <td><code>Advanced Settings</code></td>
              <td>
                <table>
                  <thead>
                    <tr>
                      <th>Parameter</th>
                      <th>Description</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><code>Main Color Texture Size</code></td>
                      <td>Resolution of the generated main color texture. Higher values give more detail but create larger files.</td>
                    </tr>
                  </tbody>
                </table>
              </td>
            </tr>
          </tbody>
        </table>
      </td>
    </tr>
    <tr>
      <td><code>Stocking Color</code></td>
      <td>
        Adjusts the base stocking color and darker details around boundaries and toes.
        <table>
          <thead>
            <tr>
              <th>Parameter</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><code>Normal Color</code></td>
              <td>Base color of the generated stocking texture.</td>
            </tr>
            <tr>
              <td><code>Dark Color</code></td>
              <td>Color used for boundary darkening, toe darkening, neck boundary darkening, and exclusion collider boundary darkening.</td>
            </tr>
            <tr>
              <td><code>Darken boundary fabric</code></td>
              <td>Adds a darker band around stocking boundaries.</td>
            </tr>
            <tr>
              <td><code>Boundary Dark Width</code></td>
              <td>Width of the darker boundary band. Shown when <code>Darken boundary fabric</code> is enabled.</td>
            </tr>
            <tr>
              <td><code>Darken Toe</code></td>
              <td>Adds darker color near the toe area.</td>
            </tr>
            <tr>
              <td><code>Toe Dark Offset</code></td>
              <td>Moves the toe darkening region forward or backward along the foot direction. Shown when <code>Darken Toe</code> is enabled.</td>
            </tr>
          </tbody>
        </table>
      </td>
    </tr>
    <tr>
      <td><code>Stocking Alpha Mask</code></td>
      <td>
        Configures the alpha mask that controls where the stocking is visible.
        <table>
          <thead>
            <tr>
              <th>Parameter</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><code>Full body tights</code></td>
              <td>Generates a full body tights-style mask instead of the usual lower body stocking mask.</td>
            </tr>
            <tr>
              <td><code>Neck Mask</code></td>
              <td>
                Shown when <code>Full body tights</code> is enabled. Cuts the mask around the neck.
                <table>
                  <thead>
                    <tr>
                      <th>Parameter</th>
                      <th>Description</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><code>Enable</code></td>
                      <td>Enables neck exclusion for full body tights.</td>
                    </tr>
                    <tr>
                      <td><code>Height Offset</code></td>
                      <td>Adjusts the neck cut height.</td>
                    </tr>
                    <tr>
                      <td><code>Dark Length</code></td>
                      <td>Adds a darker boundary band around the neck cut.</td>
                    </tr>
                  </tbody>
                </table>
              </td>
            </tr>
            <tr>
              <td><code>Mask Mode</code></td>
              <td><code>Naked</code> creates no leg stocking region. <code>KneeHigh</code> creates knee-high masks. <code>Pantyhose</code> creates a pantyhose-style lower body mask.</td>
            </tr>
            <tr>
              <td><code>Exclude Foot</code></td>
              <td>Removes the foot area from the generated mask.</td>
            </tr>
            <tr>
              <td><code>Foot Boundary Offset</code></td>
              <td>Adjusts the foot exclusion boundary. Shown when <code>Exclude Foot</code> is enabled.</td>
            </tr>
            <tr>
              <td><code>Left KneeHigh</code> / <code>Right KneeHigh</code></td>
              <td>Enables or disables knee-high generation for each side. Shown when <code>Mask Mode</code> is <code>KneeHigh</code>.</td>
            </tr>
            <tr>
              <td><code>Separate left/right height offsets</code></td>
              <td>
                Uses separate height offsets for the left and right sides.
                <table>
                  <thead>
                    <tr>
                      <th>Parameter</th>
                      <th>Description</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><code>Left Stocking Height Offset</code></td>
                      <td>Height offset for the left knee-high stocking.</td>
                    </tr>
                    <tr>
                      <td><code>Right Stocking Height Offset</code></td>
                      <td>Height offset for the right knee-high stocking.</td>
                    </tr>
                    <tr>
                      <td><code>Stocking Height Offset</code></td>
                      <td>Shared height offset used when left and right offsets are not separated.</td>
                    </tr>
                  </tbody>
                </table>
              </td>
            </tr>
            <tr>
              <td><code>Arm Stocking</code></td>
              <td>
                Adds arm stocking regions.
                <table>
                  <thead>
                    <tr>
                      <th>Parameter</th>
                      <th>Description</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><code>Enable</code></td>
                      <td>Adds arm stocking regions to the mask.</td>
                    </tr>
                    <tr>
                      <td><code>Left Arm Stocking</code> / <code>Right Arm Stocking</code></td>
                      <td>Enables or disables arm stockings for each side.</td>
                    </tr>
                    <tr>
                      <td><code>Separate left/right arm offsets</code></td>
                      <td>Uses separate length offsets for the left and right arms.</td>
                    </tr>
                    <tr>
                      <td><code>Left Arm Length Offset</code> / <code>Right Arm Length Offset</code></td>
                      <td>Length offsets for the left and right arm stockings.</td>
                    </tr>
                    <tr>
                      <td><code>Arm Length Offset</code></td>
                      <td>Shared arm stocking length offset used when left and right offsets are not separated.</td>
                    </tr>
                  </tbody>
                </table>
              </td>
            </tr>
            <tr>
              <td><code>Fishnet Pattern</code></td>
              <td>
                Generates fishnet-style holes in the alpha mask. Hands, feet, and darkened boundary bands are kept as normal tights instead of fishnet. This option does not support <code>Full body tights</code>.
                <table>
                  <thead>
                    <tr>
                      <th>Parameter</th>
                      <th>Description</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><code>Enable</code></td>
                      <td>Enables fishnet pattern generation.</td>
                    </tr>
                    <tr>
                      <td><code>Fishnet Cell Size</code></td>
                      <td>Controls the vertical size of the fishnet cells. Smaller values create denser cells.</td>
                    </tr>
                    <tr>
                      <td><code>Fishnet Line Width</code></td>
                      <td>Controls the thickness of the fishnet lines.</td>
                    </tr>
                    <tr>
                      <td><code>Fishnet Around Cells</code></td>
                      <td>Controls the number of fishnet cells around the body circumference.</td>
                    </tr>
                  </tbody>
                </table>
              </td>
            </tr>
            <tr>
              <td><code>Exclusion Colliders</code></td>
              <td>
                Uses colliders under a selected root object to remove areas from the generated alpha mask.
                <table>
                  <thead>
                    <tr>
                      <th>Parameter</th>
                      <th>Description</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><code>Enable</code></td>
                      <td>Enables exclusion collider processing.</td>
                    </tr>
                    <tr>
                      <td><code>Root</code></td>
                      <td>The transform that contains the colliders used for exclusion. Enabled colliders under this root are detected recursively.</td>
                    </tr>
                    <tr>
                      <td><code>Dark Length</code></td>
                      <td>Width of the dark boundary painted around the excluded collider area in the generated main color texture.</td>
                    </tr>
                    <tr>
                      <td><code>2nd Root</code></td>
                      <td>Enables a second collider root. Use this when another collider group needs a different dark boundary width.</td>
                    </tr>
                    <tr>
                      <td><code>2nd Dark Length</code></td>
                      <td>Dark boundary width for the second collider group.</td>
                    </tr>
                  </tbody>
                </table>
              </td>
            </tr>
            <tr>
              <td><code>Advanced Settings</code></td>
              <td>
                <table>
                  <thead>
                    <tr>
                      <th>Parameter</th>
                      <th>Description</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><code>Mask Texture Size</code></td>
                      <td>Resolution of the generated alpha mask texture.</td>
                    </tr>
                    <tr>
                      <td><code>Mask Padding Pixels</code></td>
                      <td>Expands generated mask edges by the specified number of pixels to reduce seams. For fishnet patterns, this also pads the fishnet mask around UV seams.</td>
                    </tr>
                  </tbody>
                </table>
              </td>
            </tr>
          </tbody>
        </table>
      </td>
    </tr>
    <tr>
      <td><code>Output</code></td>
      <td>
        Configures the generated object name, output location, mesh processing, and export options.
        <table>
          <thead>
            <tr>
              <th>Parameter</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><code>Object Suffix</code></td>
              <td>Suffix added to the generated stocking object name.</td>
            </tr>
            <tr>
              <td><code>Output Folder</code></td>
              <td>Folder where generated assets are saved.</td>
            </tr>
            <tr>
              <td><code>Delete previous generated stockings in hierarchy</code></td>
              <td>Deletes previously generated stocking objects with the same base name before creating a new one.</td>
            </tr>
            <tr>
              <td><code>Advanced Settings</code></td>
              <td>
                <table>
                  <thead>
                    <tr>
                      <th>Parameter</th>
                      <th>Description</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><code>Normal Offset</code></td>
                      <td>Pushes the generated stocking mesh outward along normals to reduce clipping.</td>
                    </tr>
                    <tr>
                      <td><code>Smooth Iterations</code></td>
                      <td>Number of smoothing passes applied to the generated mesh.</td>
                    </tr>
                    <tr>
                      <td><code>Smooth Strength</code></td>
                      <td>Strength of mesh smoothing.</td>
                    </tr>
                    <tr>
                      <td><code>Apply Smooth Iterations to each BlendShape frame (slow)</code></td>
                      <td>Applies smoothing to blend shape frames as well as the base mesh. This can improve deformation consistency but is slower.</td>
                    </tr>
                    <tr>
                      <td><code>Remove fully transparent faces</code></td>
                      <td>Removes mesh faces that are fully transparent in the generated alpha mask to reduce polygon count.</td>
                    </tr>
                    <tr>
                      <td><code>Export FBX if Unity FBX Exporter is installed</code></td>
                      <td>Exports an FBX when Unity FBX Exporter is available.</td>
                    </tr>
                  </tbody>
                </table>
              </td>
            </tr>
            <tr>
              <td><code>Delete Unused Generated Assets</code></td>
              <td>Deletes generated assets in the output folder that are no longer referenced by current generated stockings.</td>
            </tr>
            <tr>
              <td><code>Generate Stocking</code></td>
              <td>Creates the stocking object and generated assets.</td>
            </tr>
          </tbody>
        </table>
      </td>
    </tr>
  </tbody>
</table>
