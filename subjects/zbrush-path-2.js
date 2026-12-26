// Guided ZBrush path, part 2: new lessons for stages 6 to 10.
(function () {
  const M = 'https://help.maxon.net/zbr/en-us/Content/html/';
  const TOPO = M + 'user-guide/3d-modeling/topology/';
  const GOZ = M + 'user-guide/zbrush-other-programs/goz/';
  const Q = (q, answers, correct, why) => ({ q, answers, correct, why });

  const lessons = [
    {
      id: 'zb-topology', title: 'What good game topology looks like', group: 'Retopology', level: 'Intermediate',
      path: 'Transform > PolyF (Shift+F) to inspect',
      what: 'Topology is how polygons are arranged. For games it must hold the silhouette, bend where the body bends, and waste nothing.',
      why: 'When a joint bends, the edges around it have to compress and spread evenly. Closed loops around eyes, mouth, shoulders, elbows and knees let that happen. Rigid props do not bend, so they only need enough polygons to hold their outline and shading.',
      steps: [
        'Decide whether the asset deforms. If it does, loops come first. If not, silhouette comes first.',
        'Place closed loops around the eyes and mouth, and at least three loops across each bending joint.',
        'Spend polygons where the outline curves and save them on flat areas.',
        'Keep poles, where more or fewer than four edges meet, away from joints.',
        'Use triangles freely on flat or rigid areas, but not in the middle of a bend.'
      ],
      settings: 'Engines turn everything into triangles, so quads are for clean editing, looping and subdividing. Triangle budgets vary by studio, platform and camera distance, so always ask for the project\'s numbers.',
      use: 'Every low-poly character, weapon and prop.',
      warning: 'An even grid across the whole model looks tidy but wastes polygons on flat areas and starves the fingers and face.',
      practice: { task: 'Draw loops on a photo.', steps: ['Find a front photo of a face.', 'Draw closed loops around each eye and the mouth.', 'Connect them with quads across the cheeks.', 'Mark every pole.'], check: ['No pole sits on an eyelid or lip corner.', 'Loops around the mouth are closed.'] },
      quiz: [
        Q('An elbow collapses when it bends. What is the first topology fix?', ['More polygons along the forearm', 'More loops across the joint', 'Triangles at the elbow', 'A larger normal map'], 1, 'Several loops across the bend let the surface spread the change instead of folding at one edge.'),
        Q('Which polygons can you remove first on a rigid ammo box?', ['Those that form the outline', 'Those on flat faces', 'Those at the bevels', 'Those around the handle'], 1, 'Flat faces do not change shape or outline, so extra edges there do nothing.')
      ],
      diagram: 'zb-topology'
    },
    {
      id: 'zb-remesh-guides', title: 'Steer ZRemesher with guides', group: 'Retopology', level: 'Intermediate',
      path: 'Brush > ZRemesher Guides, with Tool > Geometry > ZRemesher',
      what: 'Guide curves show ZRemesher where you want edges to run. They are suggestions with adjustable strength, not exact edges.',
      why: 'On its own, ZRemesher finds flow from the surface shape, so it cannot know that an eyelid must have closed loops. A few guides in the key places usually do more than a high polygon count.',
      steps: [
        'Duplicate the SubTool and work on the copy.',
        'Turn on symmetry if the model is symmetrical.',
        'Choose the ZRemesher Guides brush and draw closed curves around the eyes and mouth.',
        'Add single rings at the shoulders, elbows and wrists.',
        'Set Target Polygons Count and Curve Strength, then run ZRemesher.',
        'Undo, adjust one thing and run it again. Compare two or three versions.'
      ],
      settings: 'Low Curve Strength lets ZRemesher overrule a guide, while a high value enforces it. The higher the strength, the fewer curves you should draw. If the result misses your target count, turn off Adaptive Density to land closer. Paint red where you want more polygons and blue where you want fewer, with Use Polypaint on.',
      use: 'Sculpting levels for the high-poly, and quick first-pass low-polys for props and background characters.',
      warning: 'Crossing or tightly packed guides at high strength create spirals and bad flow. Alt+draw across a curve to delete it.',
      keys: [['Alt + draw across a curve', 'Delete that guide']],
      practice: { task: 'Three attempts at one head.', steps: ['Run ZRemesher with no guides.', 'Run it with only eye and mouth loops.', 'Run it with those loops plus red paint on the face.', 'Compare all three in PolyFrame.'], check: ['The third has closed eye loops and denser polygons on the face.'] },
      quiz: [
        Q('Your guides are ignored around the mouth. What do you try first?', ['Raise Curve Strength', 'Add twenty more curves', 'Turn off symmetry', 'Run DynaMesh again'], 0, 'Strength decides how firmly guides are followed. More curves can make the flow impossible to solve.'),
        Q('You asked for 5,000 polygons and got 8,000. What brings it closer?', ['Turn on Freeze Border', 'Raise Curve Strength', 'Add creases', 'Turn off Adaptive Density'], 3, 'With Adaptive Density on, following curvature matters more than the count.')
      ],
      diagram: 'zb-guides', source: TOPO + 'zremesher/using-curves/using-curves.html'
    },
    {
      id: 'zb-retopo', title: 'Retopo brush: draw topology by hand', group: 'Retopology', level: 'Advanced',
      path: 'Brush > Retopo (ZBrush 2026.1 or later)',
      what: 'The Retopo brush lets you place vertices and polygons by hand on top of a sculpt, similar to Quad Draw in Maya.',
      why: 'Automatic tools do not know how a face is animated. Hand retopology puts every loop where a rigger needs it. Before version 2026.1 this was usually done in Maya or another program, and that is still a good choice if you have an older version.',
      steps: [
        'Select the Retopo brush and click on the sculpt. Choose Yes when ZBrush offers a new SubTool.',
        'Click to place vertices. They snap to the surface.',
        'Hold Space to preview a blue polygon between the vertices inside the brush circle, and click to confirm it.',
        'Hold Alt and drag from an edge to extrude the next polygon.',
        'Drag vertices or edges near each other to weld them.',
        'Start with the loops around eyes and mouth, then join them.'
      ],
      settings: 'Draw Size decides how many vertices are caught. A size of 1 grabs a single vertex. The brush remembers one size for normal use and another for when Space is held, so set both. PolyFrame and transparency switch on so you can see the sculpt beneath.',
      use: 'Hero characters, faces, hands and anything that will be animated close to the camera.',
      warning: 'If polygons connect to the wrong points, the brush is too large. Shrink it before undoing over and over.',
      keys: [['Space', 'Preview a polygon, click to confirm'], ['Alt + drag an edge', 'Extrude'], ['Alt + click', 'Delete a vertex or polygon'], ['Ctrl + drag on empty canvas', 'Clear stray points']],
      practice: { task: 'Retopologize one eye.', steps: ['Place eight to twelve vertices around the eye opening.', 'Extrude two rings outward.', 'Join the rings to a small patch of cheek.', 'Check it from the side.'], check: ['The loops are closed.', 'The low mesh does not cut into the eyelid from the side view.'] },
      quiz: [
        Q('Holding Space connects to a vertex on the other side of the nostril. What do you change?', ['The target polygon count', 'Dist', 'The Space-held Draw Size', 'The subdivision level'], 2, 'Only vertices inside the circle connect, and the size with Space held is stored separately.'),
        Q('You have ZBrush 2025. How do you hand-retopologize a face?', ['Use the Retopo brush', 'Use Decimation Master', 'Use Maya\'s Quad Draw or a similar tool', 'Use Sculptris Pro'], 2, 'The Retopo brush arrived in 2026.1. Quad Draw does the same job in Maya.')
      ],
      diagram: 'zb-retopo', source: TOPO + 'Retopo/02-core-workflow/02-core-workflow.html'
    },
    {
      id: 'zb-retopo-patches', title: 'Retopo faster: patches, loops and extrusions', group: 'Retopology', level: 'Advanced',
      path: 'Brush > Retopo, with the patch viewer above the canvas (ZBrush 2026.1 or later)',
      what: 'Ready-made patches cover large, simple areas in one click, so hand work is saved for the areas that need it.',
      why: 'A torso or thigh is mostly a plain grid. Placing it vertex by vertex is slow and uneven. The brush comes with more than 200 patches for common shapes.',
      steps: [
        'Finish the important loops by hand first.',
        'Choose a patch in the viewer, such as a 3 by 3 grid.',
        'Click to set its center, then hold Alt and drag to scale it.',
        'Before confirming, tap Alt to show the green border and drag it to fit the surface.',
        'Click the surface to confirm.',
        'Drag border vertices onto their neighbors to weld them to the rest of the mesh.'
      ],
      settings: 'While extruding with Alt+drag, tap Alt again to switch between extending one side and extending the whole connected loop. Release Alt and hold Ctrl during the drag to add or remove loops as you go.',
      use: 'Torsos, limbs, armor plates and creature backs.',
      warning: 'Overlapping patches do not merge. They stack like loose layers, so weld the borders and check for doubled surfaces.',
      keys: [['Alt + drag', 'Scale the patch, or extrude an edge'], ['Tap Alt while dragging', 'Switch between side and whole loop'], ['Ctrl while dragging', 'Add or remove loops']],
      practice: { task: 'Wrap a forearm.', steps: ['Make a loop of eight edges at the wrist.', 'Extrude the whole loop up to the elbow.', 'Fill the outer forearm with one patch on a second attempt.', 'Compare the time taken.'], check: ['There are no doubled polygons.', 'Loop count matches at both ends of the arm.'] },
      quiz: [
        Q('Two patches overlap and shading flickers between them. What happened?', ['They were welded twice', 'They were stacked without merging', 'The normals were smoothed', 'The count was too high'], 1, 'Each patch is created separately. You have to weld the borders yourself.'),
        Q('Which order works best on a character body?', ['Hand-made loops first, then patches', 'Patches first, then loops', 'Patches only', 'Decimate, then patches'], 0, 'Loops decide the edge counts, and patches then fill the space between them.')
      ],
      diagram: 'zb-retopo', source: TOPO + 'Retopo/05-using-topology-patches/05-using-topology-patches.html'
    },
    {
      id: 'zb-project-levels', title: 'Project detail level by level', group: 'Retopology', level: 'Intermediate',
      path: 'Tool > SubTool > Project > Project All',
      what: 'After retopology the new mesh is smooth. Projection moves its points onto the old sculpt so the detail comes back, now with clean levels.',
      why: 'A coarse mesh can only copy large shapes, and a dense one can copy pores. If you project at every level, each step only has a small distance to travel. Jumping straight to the top makes points search far away and grab the wrong surface.',
      steps: [
        'Show only the old sculpt at its highest level and the new mesh.',
        'Select the new mesh at level 1 and click Project All.',
        'Hide the old sculpt and check for spikes. If you see any, undo, lower Dist and try again.',
        'Divide once and project again.',
        'Repeat until the detail matches.',
        'Clean small errors with Smooth or the Morph brush, then archive the old sculpt.'
      ],
      settings: 'Store a morph target before each projection. If only one spot goes wrong, use the Morph brush to restore it and keep the rest. Mask closed lips and eyelids before projecting.',
      use: 'After any ZRemesher, Retopo brush or Maya topology change.',
      warning: 'Extra visible SubTools also act as sources. A visible shirt will pull the skin toward it.',
      practice: { task: 'Recover a head.', steps: ['Use the ZRemesher version of your head.', 'Project through at least four levels.', 'Break it on purpose once by projecting at level 5 only, and compare.'], check: ['The step-by-step version has no spikes at the lips or ears.'] },
      quiz: [
        Q('Spikes appear only inside the ear. What is the least work?', ['Start over with ZRemesher', 'Divide again', 'Raise Dist', 'Restore that area with the Morph brush'], 3, 'With a stored morph target you can bring back just the damaged area and sculpt it.'),
        Q('The projected face has shirt collar shapes on the neck. Why?', ['Dist was too small', 'The count was too low', 'Symmetry was on', 'The shirt SubTool was visible'], 3, 'Projection uses visible SubTools as sources, so hide everything except the pair.')
      ],
      diagram: 'zb-project-levels', source: TOPO + 'zremesher/transferring-detail/transferring-detail.html'
    },
    {
      id: 'zb-skin', title: 'Skin detail that follows the body', group: 'Surface', level: 'Advanced',
      path: 'Layers, Alpha palette and Standard or DamStandard brushes',
      what: 'Convincing skin is built in passes: folds, then wrinkles, then pores, each on its own layer.',
      why: 'Skin detail is not random. Wrinkles form across the direction a muscle pulls, and pores stretch along lines of tension. They are large and round on the nose, and fine on the eyelids. Even noise over the whole face looks like leather.',
      steps: [
        'Make sure the secondary forms are finished and approved.',
        'Create a layer named folds, then sculpt the major creases with DamStandard.',
        'Create a layer named wrinkles for finer lines, working across the direction of muscle pull.',
        'Create a layer named pores. Use a pore alpha with DragRect for patches or Spray for scatter.',
        'Change alpha, size and strength by facial area.',
        'Lower each layer until it looks right at portrait distance.'
      ],
      settings: 'Create layers at the highest subdivision level, because ZBrush requires it. A 4096 map holds about 16.8 million pixels, and Maxon\'s beginner guide suggests roughly 12 million polygons to match it.',
      use: 'Hero characters and creatures seen in close-up scenes.',
      warning: 'Pores that are as strong as wrinkles make skin look like orange peel. Reduce the pore layer by half and look again.',
      practice: { task: 'Three skin patches.', steps: ['On three dense planes, sculpt nose, forehead and back-of-hand skin from macro photos.', 'Use one layer each for lines and pores.', 'Ask someone to match each patch to its photo.'], check: ['Each patch is recognizable without a label.'] },
      quiz: [
        Q('Where should forehead lines from raising the brows run?', ['Vertically, along the muscle', 'In a random pattern', 'Horizontally, across the muscle pull', 'In circles around the brow'], 2, 'The muscle pulls up and down, so skin folds across it, side to side.'),
        Q('The art director wants 30% fewer pores. What makes that a five-second change?', ['A stored morph target', 'Pores on their own layer', 'A higher subdivision level', 'Keep Groups'], 1, 'Layer intensity scales one pass and leaves the others alone.')
      ],
      diagram: 'zb-skin', source: M + 'user-guide/3d-modeling/sculpting/3d-layers/3d-layers.html'
    },
    {
      id: 'zb-wear', title: 'Wear and damage with a story', group: 'Surface', level: 'Advanced',
      path: 'Trim, hPolish and DamStandard brushes on layers',
      what: 'Damage is believable when it appears where the object is touched, dropped or rubbed, and when it matches the material.',
      why: 'Edges and corners take impacts. Handles get polished, not scratched. Wood splits along the grain, stone chips, and soft metal dents. Decide who used the object and how before you sculpt any of it.',
      steps: [
        'Write one sentence about the object\'s history.',
        'Create a layer for large damage that changes the outline: dents, missing chips and bent corners.',
        'Create a second layer for medium wear along edges, using a trim or polish brush.',
        'Leave fine scratches for the texturing stage.',
        'Keep some areas clean so the eye can rest.',
        'Copy large damage to the low-poly if it changes the silhouette.'
      ],
      settings: 'Vary Z Intensity and angle between strokes. Turn symmetry off for this whole stage.',
      use: 'Weapons, armor, ruins, vehicles and furniture.',
      warning: 'Identical chips along every edge are the usual giveaway. Group damage in a few places and leave gaps.',
      practice: { task: 'One plank, three histories.', steps: ['Sculpt a wood plank and duplicate it twice.', 'Make one a stair tread, one a fence board and one from a shipwreck.', 'Use the same brushes on all three.'], check: ['Someone else can match each plank to its story.'] },
      quiz: [
        Q('A sword is used daily and well cared for. Where does most wear go?', ['At the grip and cutting edge', 'Evenly over the blade', 'Only on the pommel', 'In deep cracks along the center'], 0, 'Wear follows contact: hands on the grip and impacts on the edge.'),
        Q('Which detail is best left for texturing?', ['Hairline scratches', 'A dented corner', 'A missing chunk', 'A bent plate'], 0, 'Fine scratches are easier to control in roughness and color, and do not need sculpted depth.')
      ],
      diagram: 'zb-wear'
    },
    {
      id: 'zb-uv-editor', title: 'UV Editor: cut, unwrap and pack', group: 'UVs and maps', level: 'Intermediate',
      path: 'Tool > UV Map > UV Editor (ZBrush 2027.0 or later)',
      what: 'The UV Editor is a full UV workspace inside ZBrush. You can mark seams, unwrap, adjust islands and pack them, then send the result back to the model.',
      why: 'UV Master chooses seams for you and only takes hints. The UV Editor gives you exact control, so seams can sit where a sleeve is sewn or where an armor plate meets another. In versions before 2027.0, use UV Master or do this in Maya.',
      steps: [
        'Go to the lowest subdivision level and give each planned island its own polygroup.',
        'In Tool > UV Map choose Selected, Visible or All, then click UV Editor.',
        'Click Unwrap by PolyGroup for a first result, with cuts only at the polygroup borders.',
        'For more control, press 3 for edges, select seam edges, mark them as seams and use UV Unwrap and Relax.',
        'Set one texel density for all islands, then pack with P.',
        'Click Apply UV Edits to send the UVs back.'
      ],
      settings: 'Gap Size sets the space between islands. Leave more for small textures and mipmaps, for example 8 to 16 pixels at 2048, which is a common guideline. ZBrush is locked while the editor is open.',
      use: 'Low-poly props and characters before baking.',
      warning: 'Cancel UV Edits throws away your work. Use Apply UV Edits to keep it.',
      keys: [['1 / 2 / 3 / 4', 'Model, polygons, edges, points'], ['W / E / R', 'Move, rotate, scale'], ['C', 'Cut selected edges'], ['P', 'Pack'], ['S / H', 'Frame selection / all']],
      practice: { task: 'Unwrap a mug.', steps: ['Make polygroups for the outer wall, inner wall, base and handle.', 'Unwrap by PolyGroup.', 'Check for stretching, then add a cut where the handle needs one.', 'Pack and apply.'], check: ['Seams are on the inside or underneath.', 'All islands have the same texel density.'] },
      quiz: [
        Q('You have clean polygroups for each sewn panel. What is the fastest good unwrap?', ['Cubic projection', 'Automatic UV', 'UV Master with Attract', 'Unwrap by PolyGroup'], 3, 'It cuts only at your group borders, which are already the sewn seams.'),
        Q('Which seam position is best for a character\'s arm?', ['Along the outer side', 'Around the middle of the forearm', 'Along the inner side', 'Across the back of the hand'], 2, 'The inner arm is rarely seen, so small texture breaks go unnoticed.')
      ],
      diagram: 'zb-uv', source: M + 'user-guide/uv-editor/uv-editor.html'
    },
    {
      id: 'zb-texel', title: 'Texel density: keep texture detail even', group: 'UVs and maps', level: 'Intermediate',
      path: 'UV Editor > Packing Tools > Set Texel Density, or your UV tool in Maya',
      what: 'Texel density is how many texture pixels cover one meter of model. Matching it keeps neighboring objects equally sharp.',
      why: 'If a door is sharp and its frame is blurry, players notice at once. Studios set a target number per game, then allow more for hero items and less for parts nobody sees.',
      steps: [
        'Set the model to real scale first, because density depends on size.',
        'Ask for the project\'s target. For practice, use 1024 pixels per meter.',
        'Multiply the target by the size of the largest part to see what texture size you need.',
        'Set all islands to that density.',
        'Raise hero areas, such as a face, and lower hidden areas, such as shoe soles.',
        'Check with a checker texture: squares should look the same size everywhere.'
      ],
      settings: 'Doubling the density needs four times the pixels. If your islands do not fit, choose between a larger texture, a second texture set, or reusing mirrored parts.',
      use: 'Planning texture sets for props, weapons, modular buildings and characters.',
      warning: 'Scaling islands up to fill empty UV space breaks the match between parts. Rearrange them or accept the gap.',
      practice: { task: 'Work out three textures.', steps: ['At 1024 pixels per meter, work out the pixels needed across a 2 m door, a 0.5 m crate and a 0.25 m pistol.', 'Decide which need a higher density because of camera distance.'], check: ['You get 2048, 512 and 256 pixels.', 'You gave the first-person pistol a higher density and can say why.'] },
      quiz: [
        Q('A 2 m wall panel must match props at 512 pixels per meter. How many pixels wide should it be?', ['256', '512', '1024', '4096'], 2, '2 m times 512 pixels per meter is 1024 pixels.'),
        Q('A checker texture shows larger squares on the boots than on the jacket. What does that mean?', ['The boots have higher density', 'The boots have lower density', 'The boots have flipped normals', 'The jacket is stretched'], 1, 'Larger squares mean each pixel covers more surface, so the boots will look blurrier.')
      ],
      diagram: 'zb-texel', source: M + 'user-guide/uv-editor/unwrapping/unwrapping.html'
    },
    {
      id: 'zb-bake-prep', title: 'Prepare a high-poly and low-poly pair', group: 'Production', level: 'Advanced',
      path: 'Decimation Master, SubTool names and FBX or OBJ export',
      what: 'Baking copies detail from the high-poly to the low-poly texture. Most bake errors are caused by preparation, not by the baking program.',
      why: 'The baker shoots a ray from the low-poly surface and records what it hits on the high-poly. If the two do not line up, a ray misses. If parts are too close, a ray hits the wrong one. A cage, which is a slightly inflated copy of the low-poly, sets where rays start.',
      steps: [
        'Put the high-poly and low-poly in exactly the same place and scale.',
        'Check that the low-poly follows the silhouette and does not float away or sink deeply.',
        'Name pairs to match, for example barrel_low and barrel_high, so the baker can bake each pair alone.',
        'Decimate copies of the high-poly parts so they load quickly.',
        'Unwrap the low-poly, and split the UVs wherever you use a hard edge.',
        'Triangulate the low-poly before baking, so the engine uses the same triangles.',
        'Export, bake a small test, then bake at full size.'
      ],
      settings: 'In Decimation Master, run the pre-process step first and repeat it if you edit the mesh. Maxon says quality holds up well down to about 2% of the original. Turn on Keep UVs only if you need them, and Keep & Use PolyPainting if you want to bake color IDs.',
      use: 'Every normal-mapped asset, whether you bake in Marmoset Toolbag, Substance 3D Painter or Maya.',
      warning: 'A hard edge with no UV split leaves a visible line. Remember it as: a hard edge needs a UV seam. A UV seam does not need a hard edge.',
      practice: { task: 'Bake one bolt on one plate.', steps: ['Make a high-poly plate with a bolt and a flat low-poly.', 'Match the names and bake.', 'Move the high-poly by 1 cm and bake again to see the error.'], check: ['The first bake is clean.', 'You can describe what the offset error looks like.'] },
      quiz: [
        Q('The shape of a grip screw is baked onto the receiver behind it. What fixes it best?', ['Doubling the texture size', 'Matching names, then baking by name', 'Smoothing the low-poly normals', 'Decimating the screw further'], 1, 'Matching by name means the receiver only looks at its own high-poly.'),
        Q('Dark lines follow every hard edge of a low-poly crate. What was missed?', ['UV splits at the hard edges', 'A cavity map', 'A subdivision level', 'Polygroups'], 0, 'Shading breaks at a hard edge, so its two sides need separate UV space with padding.'),
        Q('Shading looks right in the baker but has faint diagonal streaks in the engine. What is likely?', ['The texture is too large', 'The high-poly had too many polygons', 'The model was symmetrical', 'The mesh was triangulated differently'], 3, 'If the engine splits quads the other way, the normal map no longer matches. Triangulate before baking.')
      ],
      diagram: 'zb-bake', source: M + 'user-guide/zbrush-plugins/decimation-master/decimation-master.html'
    },
    {
      id: 'zb-map-check', title: 'Read and fix a normal map', group: 'UVs and maps', level: 'Advanced',
      path: 'Tool > Normal Map, or your baker\'s preview',
      what: 'A tangent-space normal map stores the direction each pixel faces. Learning to read it lets you find errors before the asset reaches the engine.',
      why: 'Flat areas are a soft lavender blue. Red shows left and right tilt, and green shows up and down tilt. Two conventions exist for green, often called OpenGL (Y+) and DirectX (Y-). With the wrong one, bumps look like dents when lit from above or below.',
      steps: [
        'Put the map on the low-poly in a viewer or the engine with one moving light.',
        'Move the light above the model. Raised bolts should be bright on top.',
        'If they look sunken from above but right from the side, flip the green channel.',
        'Look for rainbow patches, which mean rays missed, and for hard color jumps at UV borders.',
        'Compare the outline with the high-poly.',
        'Fix the cause in the mesh, UVs or names, and bake again.'
      ],
      settings: 'In Tool > Normal Map, turn Tangent on for assets that move or deform. FlipG inverts the green channel. Unreal Engine normally expects DirectX style and Unity expects OpenGL style. Confirm this against your engine version and import settings. Import normal maps as normal data, not as sRGB color.',
      use: 'Quality control at the end of every bake.',
      warning: 'Painting over errors in Photoshop hides them until the next bake. Fix the source instead.',
      practice: { task: 'Break the green channel.', steps: ['Bake the bolt plate.', 'View it with a light from above.', 'Flip green and compare.', 'Write down which one your engine needs.'], check: ['You can tell which version is wrong in under five seconds.'] },
      quiz: [
        Q('Rivets look raised when lit from the left, but dented when lit from above. What is wrong?', ['The red channel is flipped', 'The UVs are too small', 'The green channel is flipped', 'The map is world space'], 2, 'Left and right (red) is correct, so only up and down (green) is reversed.'),
        Q('Rainbow blotches appear where the low-poly sinks far below the sculpt. What do you do?', ['Flip green', 'Increase texture size', 'Fit the low-poly closer, or widen the cage', 'Turn off Tangent'], 2, 'Rays are missing the high-poly there. Better fit or more cage distance lets them hit.')
      ],
      diagram: 'zb-normal', source: M + 'reference-guide/tool/polymesh/normal-map/normal-map.html'
    },
    {
      id: 'zb-goz-setup', title: 'GoZ: connect ZBrush and Maya', group: 'GoZ and export', level: 'Intermediate',
      path: 'Preferences > GoZ, and the GoZ buttons at the top of the Tool palette',
      what: 'GoZ sends a model from ZBrush to Maya, or back, with one click instead of exporting and importing files.',
      why: 'It handles file names, mesh scale and basic material setup, so small topology and UV fixes take seconds. GoZ comes with ZBrush and looks for supported programs the first time it runs.',
      steps: [
        'Install Maya, open it once, then close it.',
        'In ZBrush open Preferences > GoZ and click Update all Paths.',
        'If Maya is not found, set its path by hand in the same panel.',
        'Load a simple test model and click GoZ in the Tool palette.',
        'Choose Maya when asked. It should open with the model in the scene.',
        'In Maya, look for the GoZ shelf. That button sends the selected model back.'
      ],
      settings: 'GoZ sends the current SubTool, All sends every SubTool, and Visible sends the ones you can see. The small R clears the chosen program so you can pick another. Do not run ZBrush or Maya as Administrator on Windows, because Maxon lists that as a cause of failed sends.',
      use: 'Quick Maya fixes during sculpting: an extra loop, a UV change or a test against a rig.',
      warning: 'New Maya versions can arrive before GoZ supports them. This lesson could not confirm support for each Maya year, so check Maxon\'s current notes before you update Maya in the middle of a project.',
      practice: { task: 'First contact.', steps: ['Send a PolyMesh3D sphere to Maya.', 'Move one vertex.', 'Send it back with the GoZ shelf button.'], check: ['The moved vertex shows in ZBrush.', 'The SubTool kept its name.'] },
      quiz: [
        Q('You installed Maya after ZBrush and GoZ does not list it. What do you do first?', ['Reinstall ZBrush', 'Click Update all Paths in Preferences > GoZ', 'Export an OBJ instead', 'Run both as Administrator'], 1, 'It rescans for programs. Running as Administrator is something Maxon advises against.'),
        Q('Your character has 14 SubTools, 6 of them hidden. You want only the visible ones in Maya. Which button?', ['Visible', 'GoZ', 'All', 'R'], 0, 'Visible sends only what is shown. All would include the hidden ones.')
      ],
      diagram: 'zb-goz', source: GOZ + 'installingupgrading/installingupgrading.html'
    },
    {
      id: 'zb-goz-roundtrip', title: 'GoZ: a safe round trip', group: 'GoZ and export', level: 'Advanced',
      path: 'Tool > GoZ, then the GoZ shelf in Maya',
      what: 'GoZ opens the lowest subdivision level in Maya. When it comes back, ZBrush either updates your levels or asks to reproject the sculpt.',
      why: 'If you only moved points or changed UVs, the vertex order is the same and all your levels survive. If you added or removed edges, the old levels no longer fit, so ZBrush must rebuild and project them. Knowing which kind of edit you are making tells you how risky it is.',
      steps: [
        'Save the project, then duplicate the SubTool as a backup.',
        'Go to the lowest level and give the SubTool a unique name.',
        'Click GoZ and make the edit in Maya.',
        'Keep topology edits small: a loop, a short extrusion or a silhouette fix.',
        'Delete the object\'s history in Maya, select it and click the GoZ shelf button.',
        'If ZBrush asks to project the details, accept, then compare with the backup at each level.'
      ],
      settings: 'Displacement, normal and color maps are only sent if they show in the small preview window of their sub-palette. Create them first. Import as SubTool in Preferences > GoZ decides whether a new Maya object joins the current Tool or becomes its own.',
      use: 'Fixing UVs in Maya, adding a loop at a knee, or changing the length of a gun barrel mid-sculpt.',
      warning: 'Large topology changes give unpredictable projection. For those, import the new mesh as its own SubTool and project level by level yourself.',
      practice: { task: 'Two trips, two outcomes.', steps: ['Send a sculpted head and change only UVs. Send it back.', 'Send it again, add one edge loop at the neck and send it back.', 'Compare what ZBrush asks each time.'], check: ['The UV trip kept all levels with no question about projection.', 'The loop trip asked to project, and the face still matches the backup.'] },
      quiz: [
        Q('Which Maya edit keeps your subdivision levels without any projection?', ['Adding an edge loop', 'Deleting a face', 'Combining two meshes', 'Moving vertices'], 3, 'Moving points keeps the same vertices in the same order.'),
        Q('You need to rebuild an entire hand in Maya. What is safest?', ['GoZ and accept the projection', 'GoZ with All', 'Send it at the highest level', 'Bring it back as a new SubTool and project by level'], 3, 'Major changes are where automatic reprojection goes wrong, so control it yourself.'),
        Q('Your normal map did not arrive in Maya. What is the likely reason?', ['The model had UVs', 'Maya was already open', 'It was not showing in the Normal Map preview', 'The SubTool was visible'], 2, 'GoZ only sends maps that are in the small preview window.')
      ],
      diagram: 'zb-goz', source: GOZ + 'workflow/workflow.html'
    },
    {
      id: 'zb-goz-fix', title: 'GoZ: when it does not work', group: 'GoZ and export', level: 'Intermediate',
      path: 'Preferences > GoZ, and the shared Pixologic folder',
      what: 'GoZ works through files in a shared folder. Most problems are a wrong path, blocked permissions or a program version it does not support yet.',
      why: 'Each click writes a file, then tells the other program to read it. If a send works in one direction only, one program can write to the folder and the other cannot read it, or the reverse.',
      steps: [
        'Note which direction fails: ZBrush to Maya, or Maya to ZBrush.',
        'Click Update all Paths and check that Maya\'s path is the version you use.',
        'Make sure neither program runs as Administrator on Windows.',
        'Check that you can read and write in the Pixologic folder under Public (Windows) or Shared (macOS).',
        'If the Maya shelf is missing, close both programs and let ZBrush install GoZ again. Maxon also has a separate GoZ installer on its support site.',
        'Still blocked? Export FBX or OBJ, so your work can continue.'
      ],
      settings: 'Keep SubTool names unique and simple: letters, numbers and underscores. Maxon says to use unique names because GoZ tracks objects by them. Avoiding spaces and symbols is a general precaution.',
      use: 'Getting back to work fast on a studio or home machine.',
      warning: 'Do not reinstall everything first. Check the direction and the path, because those two take a minute.',
      practice: { task: 'Write your backup plan.', steps: ['Export a model as OBJ from Tool > Export and import it into Maya.', 'Bring it back with Tool > Import while the original is selected at the lowest level.', 'Write the steps on one card.'], check: ['The model returns at the same size.', 'Its upper levels still exist, because the vertex order did not change.'] },
      quiz: [
        Q('ZBrush sends to Maya, but Maya cannot send back. Which cause fits best?', ['The model has too many polygons', 'Folder permissions or an incomplete Maya setup', 'The normal map is missing', 'Symmetry is off'], 1, 'One-way failure is described by Maxon as an install or permissions problem.'),
        Q('GoZ fails an hour before a deadline. What is the best move?', ['Export FBX or OBJ and fix GoZ later', 'Reinstall Windows', 'Rebuild the model in Maya', 'Send it at a higher level'], 0, 'File export does the same job and does not depend on the bridge.')
      ],
      diagram: 'zb-goz', source: GOZ + 'troubleshooting/troubleshooting.html'
    },
    {
      id: 'zb-handoff', title: 'Export a clean handoff', group: 'GoZ and export', level: 'Advanced',
      path: 'Zplugin > FBX ExportImport, or Tool > Export',
      what: 'A handoff is a set of files another artist can open and use without asking you anything.',
      why: 'On a team, the rigger, texture artist and engine artist each take your files. Wrong scale, unclear names or missing low-poly parts cost them hours and come back to you.',
      steps: [
        'Check real-world size with Scale Master.',
        'Clean the SubTool list: delete tests and hidden leftovers in a saved copy.',
        'Name everything the same way, for example crate_lid_low.',
        'Export the low-poly at level 1 with UVs, and the decimated high-poly as a separate file.',
        'Import both into an empty Maya scene and check size, position, normals and names.',
        'Add a short text file with units, triangle count, texture size and normal map style.'
      ],
      settings: 'FBX can hold several parts in one file and is the usual choice for engines. OBJ is simple and reliable for one mesh. Option names in the FBX plugin vary by version, so always do the test import.',
      use: 'The end of every production stage, and every portfolio project you may reopen in a year.',
      warning: 'Never assume the export worked. Opening it in an empty scene takes one minute and catches most problems.',
      practice: { task: 'Hand off the crate.', steps: ['Prepare a folder with source, export and textures inside.', 'Export the low-poly and high-poly.', 'Open the export in an empty Maya scene.', 'Write the text file.'], check: ['The size in Maya matches your plan.', 'A friend can say what each file is from its name.'] },
      quiz: [
        Q('Your prop arrives in Maya 100 times too large. Where do you fix it?', ['Correct the scale in ZBrush, export again', 'Scale it by eye in the Maya scene', 'Scale it when it reaches the engine', 'Raise the texture size to match it'], 0, 'Fix scale at the source, or every later export will have the same error.'),
        Q('Which file does the rigger need?', ['The decimated high-poly', 'The ZBrush project only', 'The normal map', 'The low-poly in a neutral pose'], 3, 'Rigging uses the low-poly with clean loops, in its neutral pose.')
      ],
      diagram: 'zb-pipeline', source: M + 'user-guide/zbrush-plugins/scale-master/scale-master.html'
    },
    {
      id: 'zb-pose', title: 'Pose with masks and the Gizmo', group: 'Posing', level: 'Intermediate',
      path: 'Gizmo 3D (W) with a topology mask',
      what: 'To pose a part, mask everything that should stay still, put the pivot at the joint and rotate.',
      why: 'The softness of the mask edge decides how the joint bends. A hard edge tears the skin, and a very soft one bends the whole arm like rubber. Working at a low subdivision level makes the bend smooth and quick, and the detail follows.',
      steps: [
        'At the highest level create a layer for the pose, then drop to a low level.',
        'Switch on the Gizmo and hold Ctrl while dragging along the limb. The mask follows the topology.',
        'Ctrl+click the mask a few times to soften its edge at the joint.',
        'Hold Alt and move the Gizmo to the joint center, then release Alt.',
        'Rotate. Check the joint from two sides.',
        'Restore lost volume at the elbow or knee with Move and Inflate.'
      ],
      settings: 'Place the pivot inside the limb where the bone turns, not on the skin. For an elbow that is slightly toward the back of the arm.',
      use: 'Presentation poses, testing how armor moves, and fixing an A-pose.',
      warning: 'If the forearm gets thinner at the bend, that is normal volume loss from rotation. Sculpt it back rather than rotating less.',
      keys: [['Ctrl + drag (Gizmo on)', 'Mask along the topology'], ['Ctrl + click the mask', 'Blur the mask'], ['Ctrl + click empty canvas', 'Invert the mask'], ['Alt + drag the Gizmo', 'Move only the pivot']],
      practice: { task: 'Bend an elbow three ways.', steps: ['Bend with a hard mask.', 'Bend with two mask blurs.', 'Bend with ten mask blurs.', 'Compare the creases.'], check: ['You can say which amount suits an elbow and which suits a spine.'] },
      quiz: [
        Q('The whole upper arm bends like a noodle. What do you change?', ['Blur the mask more', 'Rotate more slowly', 'Blur the mask less', 'Raise the level'], 2, 'Too soft a mask spreads the rotation over a long distance.'),
        Q('The forearm rotates around a point outside the arm. What is wrong?', ['The mask is inverted', 'The pivot is not at the joint', 'Symmetry is on', 'The layer is off'], 1, 'The Gizmo rotates around its own position, so move it into the joint first.')
      ],
      diagram: 'zb-pose', source: M + 'user-guide/3d-modeling/modeling-basics/gizmo-3d/topology-masking/topology-masking.html'
    },
    {
      id: 'zb-zsphere-rig', title: 'ZSphere rig: a quick skeleton for posing', group: 'Posing', level: 'Advanced',
      path: 'Tool > Rigging, or Zplugin > Transpose Master with ZSphere Rig',
      what: 'You can place a ZSphere armature inside a finished mesh, bind the mesh to it and pose it by rotating joints.',
      why: 'Masks are quick for one arm. A rig is better when you want to try many poses or move a whole spine. This is a posing aid inside ZBrush and does not replace a game rig built in Maya.',
      steps: [
        'For a character made of several SubTools, open Transpose Master, turn on ZSphere Rig and click TPoseMesh.',
        'For one mesh, draw a ZSphere, enter Edit mode and choose the mesh with Tool > Rigging > Select, at a low level.',
        'Place the root near the hips, then add spheres at each joint, with X symmetry on.',
        'Click Bind Mesh.',
        'Turn symmetry off and pose with Rotate (R). Press A to preview.',
        'With Transpose Master, click TPose>SubT to send the pose back to all SubTools.'
      ],
      settings: 'Weights are automatic. If a rib moves with the arm, unbind, add an extra sphere to hold that area and bind again. Keep arms at 45 degrees or more from the body so they do not pick up the spine. Turn on Layer in Transpose Master to keep the pose on its own layer.',
      use: 'Trying key poses for a presentation render or a design review.',
      warning: 'Transpose Master needs light lower levels and complete SubTools. Partly hidden SubTools can cause a Vertex Mismatch error, and Gizmo deformers can change the point order.',
      practice: { task: 'Three poses for your creature.', steps: ['Rig it with no more than 20 spheres.', 'Make a standing, a walking and a crouching pose.', 'Save each on a separate layer.'], check: ['The neutral pose returns when all pose layers are off.', 'No limb drags the chest with it.'] },
      quiz: [
        Q('Lifting an arm pulls the ribs outward. What do you do?', ['Keep the bind but rotate the arm less', 'Unbind, add a rib sphere, bind again', 'Raise the Adaptive Skin Density value', 'Divide the mesh and preview once more'], 1, 'Automatic weights go to the nearest spheres. An extra one gives the ribs something to hold on to.'),
        Q('TPose>SubT reports a Vertex Mismatch. What is a likely cause?', ['A SubTool is partly hidden', 'The texture is too large', 'There are too few layers', 'Symmetry is off'], 0, 'Hidden parts change the vertex count, so the pose cannot be matched back.')
      ],
      diagram: 'zb-zsphere-rig', source: M + 'user-guide/3d-modeling/posing-your-model/rigging/rigging.html'
    },
    {
      id: 'zb-brief', title: 'Write an asset brief before you sculpt', group: 'Production', level: 'Advanced',
      path: 'Planning, before opening ZBrush',
      what: 'A brief is a single page that says what the asset is, how it is seen and what limits it must meet.',
      why: 'Studios judge artists on meeting limits as much as on looks. A brief also tells you when to stop. Without one, it is easy to spend a week on the underside of a helmet.',
      steps: [
        'Name the asset and its purpose in the game.',
        'Write down how close the camera gets, and whether it moves or deforms.',
        'Set limits: triangle count, number and size of textures, texel density and engine.',
        'Collect 10 to 20 reference images, with notes about what each one is for.',
        'List the parts and how you will make each one.',
        'Split the work into blockout, high-poly, low-poly, UVs, bake, textures and presentation, with a time limit for each.'
      ],
      settings: 'If no one gives you limits, look up breakdowns of similar assets from recent games and choose a number near the middle. Write down where it came from.',
      use: 'Art tests, freelance work and portfolio pieces.',
      warning: 'References picked only for mood do not help with construction. Include photos that show how parts join.',
      practice: { task: 'Write a brief in 30 minutes.', steps: ['Choose a prop you can hold.', 'Fill in every step above.', 'Give it to someone and ask them to describe the asset back to you.'], check: ['It fits on one page.', 'Every limit is a number.'] },
      quiz: [
        Q('Two assets have the same budget. One is held in first person and the other sits on a far shelf. What should you question?', ['The object names', 'The export format', 'The material types', 'The equal budgets'], 3, 'Detail should go where the camera is, so the first-person item normally deserves more.'),
        Q('Which line in a brief is most useful?', ['Make it look realistic', 'Not too many polygons', '8,000 triangles, one 2048 texture set', 'High quality textures'], 2, 'Only that one can be checked at the end.')
      ],
      diagram: 'zb-pipeline'
    },
    {
      id: 'zb-review', title: 'Review your work like an art lead', group: 'Production', level: 'Advanced',
      path: 'A checklist to use at the end of each stage',
      what: 'A fixed list of checks at each stage catches problems while they are still cheap to fix.',
      why: 'The same mistake costs more the later it is found. Wrong proportions take five minutes to fix in the blockout. After baking and texturing, the same fix means redoing several stages.',
      steps: [
        'Blockout: does the silhouette read small, and does the size match the plan?',
        'High-poly: do the forms work without detail, and do bevels read at game distance?',
        'Low-poly: does the outline match, are loops at the joints, and is it within budget?',
        'UVs: are seams hidden, is density even, and is there space between islands?',
        'Bake: are there no errors under a moving light, and is the green channel right?',
        'Presentation: show the final asset, its wireframe and its maps, with neutral lighting first.'
      ],
      settings: 'Take a break before each review, or flip the view horizontally. Both help you see the work fresh. Compare against the reference side by side, never from memory.',
      use: 'Self-review, team feedback and preparing for art tests.',
      warning: 'Do not ask "is it good?". Ask "what is the first thing that looks wrong?". You will get an answer you can use.',
      practice: { task: 'Review an old piece.', steps: ['Take something you made at least a month ago.', 'Run the whole list and write one finding for each stage.', 'Fix the earliest one.'], check: ['Every finding names a place and an action.'] },
      quiz: [
        Q('In a bake review you find that the head is too small for the body. What do you do?', ['Hide it with textures', 'Scale the normal map', 'Go back to the blockout and fix it', 'Add neck detail'], 2, 'It costs time, but proportions are primary forms and nothing later can hide them.'),
        Q('Which feedback request gives the most useful reply?', ['Do you like it?', 'What looks wrong first, compared with this reference?', 'Is it finished?', 'Is it better than my last one?'], 1, 'It is specific and points at a standard to compare with.')
      ],
      diagram: 'zb-forms'
    }
  ];

  ACADEMY_ADD({ subject: 'zbrush', lessons });
})();
