# Using Your Own Material {#custom-material}

Select `Custom` in the `Material` section to assign your own material for stocking generation. When the stocking is generated, the selected material is copied, then the generated main color texture and alpha mask texture are assigned to the copy. The original material is not modified.

## Using Other Shaders {#custom-shader}

lilToon is supported by default. Other shaders, such as Poiyomi, may also work, but full compatibility is not guaranteed because texture assignment differs by shader. If automatic assignment fails, manually assign the generated texture and alpha mask to the copied material. By default, generated textures are saved under `Assets/ranhai613/StockingGenerator/Generated`.
