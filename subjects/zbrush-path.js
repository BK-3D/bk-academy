// Guided ZBrush path, part 1: new lessons for stages 1 to 5, and the path itself.
// Part 2 holds the lessons for stages 6 to 10. Load both, plus zbrush-path-diagrams.js and zbrush-path-deeper.js.
(function () {
  const M = 'https://help.maxon.net/zbr/en-us/Content/html/';
  const MESH = M + 'user-guide/3d-modeling/modeling-basics/creating-meshes/';
  const Q = (q, answers, correct, why) => ({ q, answers, correct, why });

  const lessons = [
    {
      id: 'zb-canvas', title: 'The canvas, Tools and Edit mode', group: 'Foundations', level: 'Beginner',
      path: 'Tool palette > Edit (T)',
      what: 'ZBrush calls your model a Tool. You draw it onto the canvas once, then switch on Edit mode so every stroke after that sculpts it.',
      why: 'Most programs put you in a 3D scene from the start. ZBrush grew out of a painting program, so without Edit mode a drag places another picture of the Tool on the canvas. Those extra copies are not 3D objects you can sculpt. Knowing this one rule removes the most common first-day problem.',
      steps: [
        'Open the Tool palette and pick Sphere3D.',
        'Drag on the empty canvas to draw it once.',
        'Press T to turn on Edit mode before doing anything else.',
        'Click Make PolyMesh3D at the top of the Tool palette, because Sphere3D is a parametric primitive and brushes need a polymesh.',
        'Drag on empty canvas to rotate. If the model turns, you are in Edit mode and ready to sculpt.'
      ],
      settings: 'If you have stray copies on the canvas, clear them with Ctrl+N, draw the Tool again and press T. A faster start is to open a ready-made sphere project from LightBox, which is already in Edit mode.',
      use: 'Every asset starts here, whether it is a creature head, a rock or a gun grip.',
      warning: 'If a drag makes a second sphere, Edit mode is off. Do not try to fix the copies: clear the canvas, draw once and press T.',
      keys: [['T', 'Edit mode on or off'], ['Ctrl + N', 'Clear the canvas'], ['F', 'Frame the model']],
      practice: { task: 'Break it on purpose, then recover.', steps: ['Draw a sphere and do not press T.', 'Drag three more copies.', 'Clear the canvas, draw one sphere, press T and make it a PolyMesh3D.', 'Repeat until recovery takes under ten seconds.'], check: ['Dragging on empty canvas rotates the sphere.', 'A brush stroke changes its surface.'] },
      quiz: [
        Q('You drag on the canvas and a second sphere appears. What do you do?', ['Clear the canvas, draw once, then press T', 'Merge the two spheres as SubTools', 'Delete the second one in the SubTool list', 'Lower the Draw Size and try again'], 0, 'The copies are only canvas pictures, not SubTools. A clean canvas and Edit mode fix it.'),
        Q('Sphere3D is in Edit mode but brushes refuse to sculpt it. What is missing?', ['A subdivision level', 'A UV map', 'A material', 'Make PolyMesh3D'], 3, 'Primitives are parametric. They must be converted to a polymesh before sculpting.')
      ],
      diagram: 'zb-canvas', source: M + 'getting-started/basic-concepts/2d-and-3d-navigation/2d-and-3d-navigation.html'
    },
    {
      id: 'zb-navigation', title: 'Move around a model without thinking', group: 'Foundations', level: 'Beginner',
      path: 'Empty canvas, or the right-hand shelf',
      what: 'Rotate, move and zoom are all done by dragging on empty canvas, with Alt changing what the drag does.',
      why: 'Sculptors turn the model constantly, because a form that looks right from one side is often wrong from another. If navigation takes thought, you will stop turning the model and your forms will go flat.',
      steps: [
        'Rotate: drag on empty canvas.',
        'Move: hold Alt and drag on empty canvas.',
        'Zoom: hold Alt, start the drag, release Alt and keep dragging.',
        'Snap to a straight view: hold Shift while rotating.',
        'Press F whenever you lose the model.'
      ],
      settings: 'Right-click navigation can be switched on in the preferences: right-drag rotates, Alt+right-drag moves and Ctrl+right-drag zooms. It works even when the model fills the screen. Press P to toggle perspective: judge likeness with it on, and measure or align with it off.',
      use: 'Checking silhouettes, reaching under a jaw or lining up a hard-surface part to a front view.',
      warning: 'If a drag sculpts when you wanted to rotate, you started on the model. Zoom out a little so there is empty canvas around it.',
      keys: [['Drag', 'Rotate'], ['Alt + drag', 'Move'], ['Alt + drag, release Alt', 'Zoom'], ['Shift while rotating', 'Snap to a straight view'], ['F', 'Frame'], ['P', 'Perspective']],
      practice: { task: 'Two-minute navigation drill.', steps: ['Load any head from LightBox.', 'Snap to the front, left side, back and top in turn.', 'Zoom in on one ear, then frame the whole head.', 'Do it all again without looking at the keyboard.'], check: ['You never leave an accidental brush stroke on the model.'] },
      quiz: [
        Q('You need to zoom. Which sequence is right?', ['Hold Alt and drag the whole time', 'Hold Shift and drag up', 'Start with Alt held, then release it and keep dragging', 'Hold Ctrl and drag on empty canvas'], 2, 'Alt+drag moves. Letting go of Alt during the drag turns it into zoom. Ctrl+drag on empty canvas clears a mask.'),
        Q('You want to compare a prop against a flat front reference photo. What helps most?', ['Turn perspective on and zoom in', 'Turn perspective off and snap with Shift', 'Raise the subdivision level', 'Turn on PolyFrame'], 1, 'Snapping gives an exact front view, and turning perspective off removes the distortion.')
      ],
      diagram: 'zb-nav', source: M + 'user-guide/keyboard-shortcuts/shortcuts-by-category/shortcuts-by-category.html'
    },
    {
      id: 'zb-forms', title: 'Primary, secondary and tertiary forms', group: 'Foundations', level: 'Beginner',
      path: 'A way of working, using Tool > Geometry > SDiv',
      what: 'Good sculpts are built big to small: first the masses, then the shapes inside them, and surface detail last.',
      why: 'Players see a game character mostly at mid distance, where only the large shapes read. Pores cannot rescue a skull with the wrong proportions. Working in this order also matches how ZBrush stores a model: low subdivision levels move large areas cleanly, and high levels hold fine detail.',
      steps: [
        'Primary: at the lowest level or a low DynaMesh resolution, block only the main masses. For a head that is skull, jaw and neck.',
        'Turn the model through a full circle and fix proportions before adding anything.',
        'Secondary: go up a level and place shapes such as cheekbones, brow, muscle groups or armor panels.',
        'Tertiary: only at high levels, add wrinkles, pores, scratches and seams.',
        'If something big looks wrong, go back down a level and fix it there.'
      ],
      settings: 'A useful test is mesh density. If you can still count the polygons, you are in the primary stage. Add a level only when the current one cannot hold the shape you want.',
      use: 'Every AAA sculpt review checks these in order. Leads usually ask for a blockout approval before any detail is added.',
      warning: 'Lumpy surfaces come from dividing too early and then fixing large shapes with a small brush. Drop to a lower level and use a large one.',
      practice: { task: 'Three 10-minute heads.', steps: ['Head 1: primary masses only.', 'Head 2: primary for 5 minutes, secondary for 5.', 'Head 3: all three, with tertiary in the last 2 minutes only.', 'Shrink all three to thumbnail size and compare.'], check: ['Each head reads as a head at thumbnail size.', 'The first head already has believable proportions.'] },
      quiz: [
        Q('A creature sculpt has great skin detail but looks weak at game distance. Where do you work next?', ['Add stronger pores', 'Primary forms at a low level', 'A higher subdivision level', 'A different MatCap'], 1, 'Distance hides detail and shows mass. The fix is in the large shapes.'),
        Q('The surface looks lumpy after blocking a shoulder. What is the likely cause?', ['Dividing too early', 'Perspective was on', 'Symmetry was on', 'Too few SubTools'], 0, 'Dense meshes record every small hand movement. Large shapes belong on coarse meshes.')
      ],
      diagram: 'zb-forms'
    },
    {
      id: 'zb-silhouette', title: 'Judge a sculpt by its silhouette', group: 'Foundations', level: 'Beginner',
      path: 'Material palette > flat material, with Move brushes',
      what: 'The silhouette is the outline of the model against the background. Checking it removes detail and shows whether the design reads.',
      why: 'In a game, players identify enemies, weapons and pickups by outline before anything else. The silhouette also survives into the low-poly model, while small detail moves to a normal map. A normal map can never change the outline.',
      steps: [
        'Pick a flat color material so all shading disappears.',
        'Rotate slowly and look only at the outline.',
        'Find spots where two shapes merge into one blob, and long edges with no change of rhythm.',
        'Push and pull with a large Move brush at a low level.',
        'Switch back to a neutral gray material to check the forms.'
      ],
      settings: 'Keep the brush at least a third of the size of the part you are moving. Also view the model small: zoom out until it is about 3 cm tall on your screen.',
      use: 'Character class design, weapon recognition and choosing which details must be real geometry on the low-poly.',
      warning: 'Checking only the front view is the usual mistake. Three-quarter and back views are what players see most in third-person games.',
      practice: { task: 'Six silhouettes of one creature.', steps: ['Block a simple creature.', 'Save six copies and change only the outline of each with Move.', 'View them in flat color, side by side.', 'Pick the clearest.'], check: ['You can describe each creature in one word from the outline alone.'] },
      quiz: [
        Q('Which change must be modeled into the low-poly mesh, not baked?', ['Skin pores', 'Fabric weave', 'Shallow scratches', 'A 5 cm horn on a helmet'], 3, 'A horn changes the outline. Normal maps only change shading.'),
        Q('Why switch to a flat color material for this check?', ['It makes strokes faster', 'It reduces the polygon count', 'It hides shading, so only the outline is left', 'It is required before baking'], 2, 'With no shading, your eye cannot be distracted by surface detail.')
      ],
      diagram: 'zb-silhouette'
    },
    {
      id: 'zb-choose-base', title: 'Choose the right starting mesh', group: 'Foundations', level: 'Beginner',
      path: 'ZSpheres, DynaMesh, Sculptris Pro or ZModeler',
      what: 'ZBrush has several ways to begin a model. Pick by asking what the shape is and what has to happen to it later.',
      why: 'Each method handles topology differently. DynaMesh gives an even grid everywhere. Sculptris Pro adds triangles only where you work. ZSpheres give a light, posable skeleton with a mesh around it. ZModeler gives exact polygons. Choosing well avoids rebuilding the mesh halfway through.',
      steps: [
        'Limbs, tentacles, trees or a full creature: start with ZSpheres.',
        'A head, rock or other single mass: start with a sphere and DynaMesh.',
        'Fast concept work, or fine detail in one spot: turn on Sculptris Pro.',
        'Weapons, crates and machined parts: use ZModeler with Live Boolean.',
        'A mesh that already has good topology from Maya: import it and subdivide. Do not DynaMesh it.'
      ],
      settings: 'You can switch as you go. A common route is ZSpheres to Adaptive Skin to DynaMesh for sculpting, then ZRemesher or manual retopology for clean levels.',
      use: 'Decide this before opening ZBrush, as part of planning the asset.',
      warning: 'DynaMesh and Sculptris Pro both replace topology and lose UVs. Never run them on a mesh whose UVs or vertex order you need to keep.',
      practice: { task: 'Plan five assets.', steps: ['Write down a dragon, a boulder, a pistol, a jacket and a tree.', 'Next to each, note the starting method and the reason.', 'Build a five-minute blockout of two of them.'], check: ['Every reason mentions shape or a later step, not just habit.'] },
      quiz: [
        Q('You receive a Maya head with finished UVs and need wrinkles on it. How do you start?', ['DynaMesh it at high resolution', 'Turn on Sculptris Pro', 'Import and subdivide it', 'Rebuild it from ZSpheres'], 2, 'Subdividing keeps topology and UVs. The other options replace the mesh.'),
        Q('Which start suits a six-legged creature you still want to pose and re-proportion?', ['A ZModeler cube', 'ZSpheres', 'A Sculptris Pro sphere', 'A plane'], 1, 'A ZSphere armature can be reposed and rescaled before you commit to a mesh.')
      ],
      diagram: 'zb-choose-base', source: MESH + 'sculptris-pro/sculptris-pro.html'
    },
    {
      id: 'zb-zspheres', title: 'ZSpheres: build an armature', group: 'ZSpheres', level: 'Beginner',
      path: 'Tool > ZSphere (two-tone red ball)',
      what: 'ZSpheres are linked balls that act as a skeleton. You draw, move, scale and rotate them to lay out a body, then ZBrush wraps a mesh around them.',
      why: 'A handful of spheres can describe a whole creature, so changing a leg length takes seconds. Each new sphere is a child of the one it was drawn on. Rotating near a parent swings everything below it, much like joints in a rig. The first sphere is the root and cannot be deleted.',
      steps: [
        'Pick the ZSphere tool, draw it on the canvas and press T for Edit mode.',
        'Turn on X symmetry with the X key.',
        'In Draw mode (Q), drag on the root to add a child, and keep dragging until it is the size you want.',
        'Click the gray link between two spheres to insert a joint there, such as a knee.',
        'Press W to move, E to scale and R to rotate. Return to Q to add more.',
        'Press A to preview the mesh, and A again to go back.'
      ],
      settings: 'With symmetry on, watch the attachment dots. When they merge and turn green, the new sphere sits exactly on the center line, which is what you want for spine, neck and tail. Hold Shift as you start the drag to make a child the same size as its parent.',
      use: 'Base meshes for creatures, characters, hands, trees, roots and cables.',
      warning: 'If a center sphere appears twice, you missed the green dot. Undo, or Alt+click the extra one in Draw mode to delete it.',
      keys: [['Q', 'Draw: add spheres'], ['Alt + click', 'Delete a sphere (Draw mode)'], ['W / E / R', 'Move, scale, rotate'], ['A', 'Preview the mesh'], ['Shift at start of drag', 'Child at parent size']],
      practice: { task: 'Build a simple human figure.', steps: ['Start with the root at the hips.', 'Add chest, neck and head on the center line.', 'Add shoulders and hips with X symmetry.', 'Click links to insert elbows, wrists, knees and ankles.', 'Preview with A after every two or three spheres.'], check: ['Center spheres are single, not doubled.', 'The preview shows no twisted or collapsed limbs.'] },
      quiz: [
        Q('You need a knee between an existing hip and ankle. What is quickest?', ['Click the link between them in Draw mode', 'Delete the ankle and redraw the leg', 'Scale the hip until it reaches the knee', 'Append a second ZSphere SubTool'], 0, 'Clicking a link inserts a sphere in that chain without rebuilding it.'),
        Q('Drawing a neck with symmetry on gives you two necks. Why?', ['The root was too small', 'Preview was on', 'The density was too high', 'The sphere was not placed on the center line'], 3, 'Off-center drawing creates a mirrored pair. Wait until the dots merge and turn green.'),
        Q('Why place the root at the hips for a humanoid?', ['It makes the mesh denser', 'It is the only place symmetry works', 'It keeps UVs intact', 'Upper and lower body can then turn around a sensible pivot'], 3, 'Children follow their parent, so the root should sit where the body naturally pivots.')
      ],
      diagram: 'zb-zspheres', source: MESH + 'zspheres/basic-controls/basic-controls.html'
    },
    {
      id: 'zb-zsphere-creature', title: 'ZSpheres: proportions, bulk and wings', group: 'ZSpheres', level: 'Intermediate',
      path: 'Tool > ZSphere, in Move, Scale and Rotate modes',
      what: 'Once the chain exists, you shape the character by changing distances and sphere sizes, and use Magnet-Spheres to pull extra bulk or wing shapes out of the skin.',
      why: 'This is the cheapest moment to fix proportions. Moving a wrist here costs one drag. The same change on a finished sculpt means masking, moving and repairing. Magnet-Spheres are links that you break on purpose. The sphere stays as an invisible attractor that stretches the nearby mesh.',
      steps: [
        'In Move mode, drag single spheres to set limb lengths.',
        'Hold Alt and drag a link in Move mode to move the whole chain below it.',
        'In Scale mode, enlarge the ribcage and hips and narrow the waist and joints.',
        'For a wing or crest, draw a sphere out from the body, then Alt+click its link in Draw mode to turn it into a Magnet-Sphere.',
        'Press A and look at the silhouette. Adjust and preview again.'
      ],
      settings: 'Maxon\'s guide says Magnet-Spheres need Classic Skinning, which you switch on in Tool > Adaptive Skin. If a magnet does nothing in the preview, check that first.',
      use: 'Fast creature variations: one armature can become a wolf, a horse and a lizard in minutes.',
      warning: 'Spheres packed too closely make pinched, messy polygons. Use the fewest spheres that describe the shape, and place them at joints.',
      keys: [['Alt + drag a link', 'Move the whole chain (Move mode)'], ['Alt + click a link', 'Make a Magnet-Sphere (Draw mode)']],
      practice: { task: 'One armature, three animals.', steps: ['Build a four-legged armature with a tail.', 'Save it as a Tool.', 'Make a heavy, a slender and a low-slung version using only Move and Scale.', 'Compare the previews as silhouettes.'], check: ['All three read as different animals.', 'None has pinched joints in the preview.'] },
      quiz: [
        Q('You want to shift an entire foreleg, not just one joint. What do you do?', ['Drag the shoulder sphere only', 'Alt+click the link in Draw mode', 'Alt+drag the link in Move mode', 'Scale the leg up'], 2, 'Alt+dragging a link in Move mode carries the chain. Alt+click in Draw mode would break the link into a magnet.'),
        Q('A Magnet-Sphere has no effect on the preview. What should you check first?', ['The canvas size', 'Classic Skinning in Adaptive Skin', 'The MatCap', 'Sculptris Pro'], 1, 'Magnet-Spheres are documented as working with Classic Skinning.')
      ],
      diagram: 'zb-zsphere-chain', source: MESH + 'zspheres/advanced-techniques/advanced-techniques.html'
    },
    {
      id: 'zb-adaptive-skin', title: 'Adaptive Skin: turn ZSpheres into a mesh', group: 'ZSpheres', level: 'Intermediate',
      path: 'Tool > Adaptive Skin',
      what: 'Adaptive Skin wraps a low-poly mesh around the armature. Make Adaptive Skin saves it as a new Tool you can sculpt.',
      why: 'The ZSpheres are only a guide until this step. The preview is temporary, and the new mesh is a separate Tool, so your armature stays available if you need to change it later.',
      steps: [
        'Finish the armature and press A to preview.',
        'Open Tool > Adaptive Skin and set Density.',
        'Set DynaMesh Resolution to 0 if you want the clean quad skin. Leave it above 0 if you plan to sculpt freely with DynaMesh.',
        'Preview again and check hands, hips and shoulders.',
        'Click Make Adaptive Skin.',
        'Open the Tool palette, select the new Tool whose name starts with Skin_, and start sculpting.'
      ],
      settings: 'Density sets how many subdivisions the skin gets. Ires controls how many children a sphere can hold before the joint gets extra resolution, so change it if a limb does not convert properly. Mbr sets how webbed L and T shaped joints are, from 0 (none) to 100.',
      use: 'Making a first sculpting mesh for a character or creature, with low levels that still pose well.',
      warning: 'The classic mistake is sculpting while the preview is on instead of on the new Tool. Check the Tool name before your first stroke.',
      practice: { task: 'Compare two skins of one armature.', steps: ['Take your four-legged armature.', 'Make a skin with DynaMesh Resolution 0.', 'Make a second with DynaMesh Resolution above 0.', 'View both with PolyFrame (Shift+F).'], check: ['You can point out the quad loops around the limbs in the first skin.', 'You can say which you would pick for posing and which for free sculpting.'] },
      quiz: [
        Q('You want limb loops that follow the armature, not an even grid. Which setting matters?', ['DynaMesh Resolution at 0', 'Mbr at 100', 'Density at its lowest', 'Preview left on'], 0, 'At 0 the skin is not passed through DynaMesh, so the edges keep following the spheres.'),
        Q('After Make Adaptive Skin you still see ZSpheres. What now?', ['Select the new Skin_ Tool', 'Click it again', 'Raise the Density', 'Delete the armature'], 0, 'The mesh was created as a separate Tool. The armature stays selected until you switch.')
      ],
      diagram: 'zb-adaptive-skin', source: M + 'reference-guide/tool/zsphere/adaptive-skin/adaptive-skin.html'
    },
    {
      id: 'zb-zsketch', title: 'ZSketch: lay on muscle strips', group: 'ZSpheres', level: 'Intermediate',
      path: 'Tool > ZSketch > EditSketch (Shift+A)',
      what: 'ZSketch lets you paint strips of ZSpheres over an armature, like pressing clay strips onto a wire figure.',
      why: 'It bridges a stick-figure armature and a real body. Because the strips can be bound to the armature, you can sketch anatomy first and still change the pose.',
      steps: [
        'Start with a simple ZSphere armature.',
        'Press Shift+A to enter sketch mode.',
        'Paint long strips along the limbs, following real muscle directions.',
        'Hold Shift to smooth strips into each other.',
        'Press A to preview the skin.',
        'Use Tool > ZSketch > Bind so the sketch follows the armature when you pose it.',
        'Open Tool > Unified Skin, set Resolution and Smooth, and click Make Unified Skin.'
      ],
      settings: 'SoftBind widens how far each armature sphere influences the sketch. Use Reset Binding if you add spheres to the armature later. In Unified Skin, Resolution sets polygon density, Smooth softens the lumps, and SDiv adds subdivision levels.',
      use: 'Learning anatomy, creature muscle studies and quick organic concepts.',
      warning: 'Unified Skin makes a new, even mesh with no useful edge loops. Plan to retopologize it before animation.',
      keys: [['Shift + A', 'Sketch mode on or off'], ['A', 'Preview the skin']],
      practice: { task: 'Sketch one arm.', steps: ['Make a shoulder, elbow and wrist armature.', 'Add deltoid, biceps, triceps and forearm strips.', 'Preview, then smooth the joins.', 'Bind and bend the elbow.'], check: ['Muscle strips start and end where the real ones attach.', 'The sketch follows the bend without leaving pieces behind.'] },
      quiz: [
        Q('You added two armature spheres after binding and the sketch no longer follows correctly. What helps?', ['Raising Smooth', 'Make Adaptive Skin', 'Turning off symmetry', 'Reset Binding'], 3, 'Binding was calculated for the old armature, so it must be assigned again.'),
        Q('Why not send a Unified Skin straight to rigging?', ['It has no volume', 'It cannot be exported', 'Its even grid has no loops at the joints', 'It keeps the ZSpheres inside'], 2, 'It is good for sculpting, but joints need edge loops to bend cleanly.')
      ],
      diagram: 'zb-zsketch', source: M + 'reference-guide/tool/zsphere/zsketch/zsketch.html'
    },
    {
      id: 'zb-sculptris', title: 'Sculptris Pro: detail only where you need it', group: 'Sculptris Pro', level: 'Beginner',
      path: 'Stroke > Sculptris Pro, or the button above the canvas',
      what: 'With Sculptris Pro on, brushes add and remove triangles as you stroke, so you never have to manage resolution.',
      why: 'A normal brush can only move vertices that exist. Sculptris Pro creates them first, so you can pull a horn out of a plain sphere without stretching it. By default a small brush makes dense triangles and a large brush makes few. DynaMesh differs because it uses one even density for the whole object.',
      steps: [
        'Start with a polymesh that has no subdivision levels and nothing hidden.',
        'Click the Sculptris Pro button above the canvas.',
        'Look at the cursor. Purple means it is active on this mesh.',
        'Pull large forms with SnakeHook and a big brush.',
        'Shrink the brush and add detail. Triangles appear only under it.',
        'Hold Shift to smooth. An orange cursor means smoothing will also reduce triangles.'
      ],
      settings: 'If the cursor stays red, check four things: subdivision levels, an unconverted primitive, a ZSphere, or hidden geometry. A Maxon support note says any hidden part turns the mode off, while the user guide says version 2021.6 added support for it, so show everything if in doubt.',
      use: 'Concept sculpts, adding a feature to one area, and cleaning places where Boolean parts meet.',
      warning: 'It does not keep UVs. Never use it on a mesh that already has production UVs.',
      practice: { task: 'A creature head from a sphere in 20 minutes.', steps: ['Turn on Sculptris Pro on a PolyMesh3D sphere.', 'Pull out a jaw, horns and neck with SnakeHook.', 'Add eye sockets and mouth with a medium brush.', 'Add wrinkles around one eye with a tiny brush.', 'Press Shift+F and study the triangles.'], check: ['The wireframe is dense at the eye and light at the back of the head.', 'The horns are not stretched.'] },
      quiz: [
        Q('Sculptris Pro is on but the cursor is still red. What is the most likely cause?', ['The brush is too large', 'The mesh has subdivision levels', 'Symmetry is on', 'The material is a MatCap'], 1, 'The mode does not work on a mesh with subdivision levels, so brushes act normally.'),
        Q('You need one sharp scar on an otherwise finished rough sculpt. Why is Sculptris Pro better than raising DynaMesh resolution?', ['It keeps UVs', 'It adds density only at the scar', 'It creates quads', 'It adds a subdivision level'], 1, 'DynaMesh would raise density everywhere. Sculptris Pro adds triangles only under the brush.')
      ],
      diagram: 'zb-sculptris', source: MESH + 'sculptris-pro/using-sculptris-pro/using-sculptris-pro.html'
    },
    {
      id: 'zb-sculptris-settings', title: 'Sculptris Pro: control the triangle density', group: 'Sculptris Pro', level: 'Intermediate',
      path: 'Stroke > Sculptris Pro',
      what: 'Four controls decide how many triangles a stroke adds or removes: Adaptive Size, Combined, SubDivide Size and UnDivide Ratio.',
      why: 'The defaults are fine for sketching, but a long session can leave some areas far denser than others. Knowing these controls lets you keep the mesh light, or lock one density for a consistent surface.',
      steps: [
        'Leave Adaptive Size on for normal work, so brush size drives density.',
        'Turn Adaptive Size off to use a fixed density, then set SubDivide Size. Lower values make smaller triangles.',
        'Leave Combined on to add and remove triangles in the same stroke. Turn it off to only add.',
        'Raise UnDivide Ratio and smooth over heavy areas to thin them out.',
        'Check the result with PolyFrame and the active point count.'
      ],
      settings: 'The Stroke palette settings are global. A brush can use its own values if you turn off Use Global in Brush > Sculptris Pro. Dots, FreeHand and Spray strokes work. DragRect and DragDot do not.',
      use: 'Keeping concept sculpts light enough to hand on, and matching density across parts.',
      warning: 'The standard Move brush does not add triangles, so large pulls stretch the mesh. Use SnakeHook to stretch. Insert and curve brushes, BackfaceMask and Mask By Polygroups do not work in this mode either.',
      practice: { task: 'Make density visible.', steps: ['Take one sphere and draw three identical strokes with a small, medium and large brush.', 'Repeat on a second sphere with Adaptive Size off.', 'Compare both in PolyFrame.', 'Smooth one dense stroke with a high UnDivide Ratio.'], check: ['The first sphere shows three densities and the second shows one.', 'The smoothed area has visibly fewer triangles.'] },
      quiz: [
        Q('You want the same triangle size with every brush size. What do you change?', ['Turn off Adaptive Size, set SubDivide Size', 'Turn off Combined and lower Draw Size', 'Raise UnDivide Ratio and then smooth', 'Turn on BackfaceMask and Use Global'], 0, 'Adaptive Size links density to brush size. With it off, SubDivide Size sets the density.'),
        Q('An alpha set to DragRect will not add detail in Sculptris Pro. Why?', ['The alpha is too dark', 'The mesh has no UVs', 'Combined is on', 'DragRect is not a supported stroke'], 3, 'Only Dots, FreeHand and Spray are supported. Stamp alphas after moving to a subdivided mesh.')
      ],
      diagram: 'zb-sculptris', source: M + 'reference-guide/stroke/sculptris-pro/sculptris-pro.html'
    },
    {
      id: 'zb-sculptris-cleanup', title: 'From Sculptris Pro to a clean sculpt', group: 'Sculptris Pro', level: 'Intermediate',
      path: 'Tool > Geometry > ZRemesher, then Tool > SubTool > Project',
      what: 'A Sculptris Pro concept is a bag of uneven triangles. This lesson turns it into quads with subdivision levels, without losing the design.',
      why: 'Layers, map export and Transpose Master all work best with subdivision levels, which triangle soup does not have. Doing this change at the end of concept work gives you speed first and control afterward.',
      steps: [
        'Stop when the primary and secondary forms are approved. Leave pores for later.',
        'Duplicate the SubTool and rename the copy with _low.',
        'Run ZRemesher on the copy. Turn on symmetry first if the design is symmetrical.',
        'Show only the original and the copy.',
        'With the copy selected, click Project All, then divide once and project again.',
        'Repeat until the copy matches, then hide the original and check for spikes.'
      ],
      settings: 'Lower the Dist slider in the Project section if nearby surfaces, such as closed lips or fingers, grab each other. Undo and retry with a new value rather than smoothing the damage away.',
      use: 'The normal bridge from a fast concept to a production high-poly.',
      warning: 'Projecting at the highest level straight away causes spikes. Project at each level on the way up.',
      practice: { task: 'Convert your 20-minute head.', steps: ['Follow the steps on the creature head.', 'Aim for five levels.', 'Compare against the original with both visible.'], check: ['The silhouette matches from four sides.', 'Level 1 still reads as the creature.'] },
      quiz: [
        Q('When is the best moment to convert a Sculptris Pro concept?', ['Before the primary forms', 'After all pores are finished', 'After secondary forms, before pores', 'After baking'], 2, 'Forms are approved but you have not spent time on fine detail that projection may soften.'),
        Q('Projection makes the upper lip stick to the lower lip. What do you try first?', ['Divide twice more', 'Smooth the lips', 'Undo and lower Dist', 'Raise the ZRemesher count'], 2, 'Dist limits how far the search goes, so a smaller value stops it reaching the wrong surface.')
      ],
      diagram: 'zb-project-levels', source: M + 'user-guide/3d-modeling/topology/zremesher/transferring-detail/transferring-detail.html'
    },
    {
      id: 'zb-insert-mesh', title: 'Insert Mesh brushes for bolts, horns and teeth', group: 'Brushes', level: 'Intermediate',
      path: 'Brush > IMM brushes, with the strip above the canvas',
      what: 'Insert Mesh brushes place finished geometry on your model with one drag. A Multi Mesh (IMM) brush holds a whole library of parts.',
      why: 'AAA props reuse the same bolts, vents and buckles across many assets. An IMM library makes them consistent and saves hours. Inserted parts are real meshes, so they can be split, fused with DynaMesh or used in Booleans.',
      steps: [
        'Work on a mesh with no subdivision levels, or on a separate SubTool.',
        'Press B and choose an IMM brush, then pick a part from the strip.',
        'Drag on the surface to place and scale it.',
        'While still dragging, hold Ctrl to keep the original proportions, or Shift to line up with a world axis.',
        'Hold Space during the drag to slide the part over the surface.',
        'Split the parts into their own SubTool: ZBrush masks the rest of the model, so use Split Masked or Unmasked Points, and check which side moves.'
      ],
      settings: 'Z Intensity at 100 keeps the original height, and lower values flatten the part. High Projection Strength bends the part to the surface, while low values keep its own shape, which suits metal.',
      use: 'Rivets on armor, teeth and claws on creatures, vents on sci-fi panels.',
      warning: 'Parts that only touch the surface leave gaps in the bake. Sink every part slightly into the surface below.',
      keys: [['Ctrl while dragging', 'Keep proportions'], ['Shift while dragging', 'Align to a world axis'], ['Space while dragging', 'Slide the part']],
      practice: { task: 'Build your own four-part IMM.', steps: ['Model a hex bolt, a rivet, a vent and a handle.', 'Put them in one Tool as SubTools, each facing the camera.', 'Use Brush > Create InsertMultiMesh.', 'Place each one on a cube and save the brush.'], check: ['Every part sits upright when inserted.', 'No part floats above the surface.'] },
      quiz: [
        Q('Bolts look squashed after inserting. What do you do?', ['Subdivide the bolts', 'Hold Ctrl during the drag', 'Raise Draw Size', 'Turn on BackfaceMask'], 1, 'Ctrl keeps the inserted mesh at its original proportions.'),
        Q('A metal handle bends to follow a curved surface. Which setting do you lower?', ['Projection Strength', 'LazyRadius', 'Focal Shift', 'CreaseLvl'], 0, 'High Projection Strength makes the mesh conform. Rigid parts need a low value.')
      ],
      diagram: 'zb-insert-mesh', source: M + 'user-guide/3d-modeling/sculpting/sculpting-brushes/insert-mesh/insert-mesh.html'
    },
    {
      id: 'zb-hard-plan', title: 'Plan a hard-surface prop', group: 'Hard surface', level: 'Intermediate',
      path: 'SubTools, ZModeler and Live Boolean together',
      what: 'Split a mechanical object into manufactured parts first, then choose how each part will be modeled.',
      why: 'Real objects are assembled from plates, tubes, screws and moldings. Modeling them that way gives believable seams and lets each part have its own material and bevel. It also keeps cuts editable for longer.',
      steps: [
        'Collect side, top and close-up reference, plus one known real measurement.',
        'List the parts as they would be made: receiver, barrel, grip, screws.',
        'Block each part as a simple SubTool at the right size.',
        'Check the silhouette before cutting anything.',
        'Mark each part: ZModeler for clean shapes, Boolean for cuts, IMM for repeated parts.',
        'Decide which cuts must be real on the low-poly and which will be baked.'
      ],
      settings: 'Name SubTools by part and role, for example receiver_main, receiver_cut_port and grip_main. You will need those names for Booleans and for matching meshes when baking.',
      use: 'Weapons, vehicles, crates, armor and environment machinery.',
      warning: 'Starting with small vents and screws hides bad proportions. Block the whole object first.',
      practice: { task: 'Break down a real object.', steps: ['Photograph a power tool or flashlight from three sides.', 'List its parts and how each was made.', 'Block it in ZBrush with one SubTool per part in 15 minutes.'], check: ['Every visible seam is a border between two SubTools.', 'The blockout matches the photo outline.'] },
      quiz: [
        Q('A shallow 1 mm engraved logo and a deep magazine well both need cutting. How would you treat them on the low-poly?', ['Model both', 'Bake both', 'Model the logo, bake the well', 'Bake the logo, model the well'], 3, 'Deep openings show depth and change the outline. A 1 mm engraving reads fine in a normal map.'),
        Q('Why keep the cutter as its own SubTool as long as you can?', ['It lowers the polygon count', 'It creates UVs', 'It makes brushes faster', 'The cut stays movable and resizable'], 3, 'Live Boolean previews the cut, so you can still change its position until you make the final mesh.')
      ],
      diagram: 'zb-hard-plan'
    },
    {
      id: 'zb-boolean-order', title: 'Boolean order and Start groups', group: 'Boolean', level: 'Intermediate',
      path: 'Tool > SubTool (operator icons and Start arrow)',
      what: 'Live Boolean reads the SubTool list from top to bottom. Each SubTool is added to, subtracted from, or intersected with the result so far.',
      why: 'The same parts in a different order give a different result. A cutter only affects what is above it in its group. Start flags let one Tool hold several independent Boolean results, such as a receiver and a grip.',
      steps: [
        'Put the main body at the top of the list.',
        'Place each cutter below the part it cuts and choose the subtract icon.',
        'Turn on Render > Render Booleans > Live Boolean.',
        'Move and scale the cutters while watching the result.',
        'Click the arrow beside a SubTool thumbnail to add a Start flag wherever a new group should begin.',
        'When happy, use Tool > SubTool > Boolean > Make Boolean Mesh. The result appears as a new Tool.'
      ],
      settings: 'Only visible SubTools are processed, so hiding a cutter is a quick before-and-after test. Each Start group becomes its own SubTool in the result.',
      use: 'Panel cuts, ports, vents, screw holes and recessed screens.',
      warning: 'If a cutter shows as a solid lump, it is either set to add or sits above the part it should cut. Check the list, not the model.',
      practice: { task: 'Prove that order matters.', steps: ['Make a cube, a cylinder set to subtract and a thin plate set to add.', 'Place the plate above the cylinder and note the result.', 'Move the plate below the cylinder and compare.', 'Add a Start flag to the plate and compare again.'], check: ['You can predict each result before you look.'] },
      quiz: [
        Q('A handle should cover a hole, but the hole cuts through it too. What do you change?', ['Move the handle to the top', 'Set the handle to intersect', 'Move the handle below the cutter', 'Subdivide the handle'], 2, 'Anything added after the subtraction is not affected by it.'),
        Q('You want two separate result meshes from one list. What do you use?', ['Two materials', 'A Start flag on the second group', 'Merge Down', 'A higher DynaMesh resolution'], 1, 'Each Start group is calculated separately and produces its own SubTool.')
      ],
      diagram: 'zb-boolean', source: MESH + 'live-boolean/boolean-process/boolean-process.html'
    },
    {
      id: 'zb-boolean-fix', title: 'Fix a failed Boolean', group: 'Boolean', level: 'Advanced',
      path: 'Render > Render Booleans > Show Coplanar, Show Issues',
      what: 'Most Boolean errors come from faces lying exactly on top of each other, or from meshes that are not closed.',
      why: 'A Boolean needs to know what is inside and outside a volume. Two faces in the same place, a hole in the mesh, or an edge shared by three polygons all make that question impossible to answer.',
      steps: [
        'Read the message. A warning with a good-looking result can be acceptable if you will not run another Boolean on it.',
        'Turn on Show Coplanar. Problem faces turn red.',
        'Nudge or slightly rotate the red SubTool until the red disappears.',
        'If there is still an error, turn on Show Issues on the result to find holes.',
        'Trace them back to the source SubTool, fix it there and run the Boolean again.'
      ],
      settings: 'Keep parts at a similar polygon density. Cutting a very dense mesh with a very light one makes long thin triangles that cause trouble in later Booleans. Use modest Dynamic Subdivision levels for the same reason.',
      use: 'Rescuing weapon and vehicle parts without remodeling them.',
      warning: 'Do not patch the broken result. Fix the source parts, because you will probably run the Boolean again.',
      practice: { task: 'Cause and fix both errors.', steps: ['Snap a cutter exactly flush with a cube face and run the Boolean.', 'Find it with Show Coplanar and push the cutter through.', 'Delete one face of a cutter and run it again.', 'Close the hole and confirm a clean result.'], check: ['No red faces remain.', 'The final result reports no warnings.'] },
      quiz: [
        Q('A slot cutter ends exactly level with the top of a box and the result is broken. What is the best fix?', ['Extend the cutter past the surface', 'Divide the box', 'Use ZRemesher on the result', 'Turn off Live Boolean'], 0, 'Flush faces are coplanar. Extending the cutter removes the overlap.'),
        Q('One SubTool appears uncut in the final mesh. What does that suggest?', ['It had an error and was skipped', 'It has too many polygons', 'It needs UVs', 'It was at subdivision level 1'], 0, 'Maxon\'s guide says SubTools with errors are left unprocessed. Fix that part and run it again.')
      ],
      diagram: 'zb-coplanar', source: MESH + 'live-boolean/warning-messages/warning-messages.html'
    },
    {
      id: 'zb-bevels', title: 'Bevels that survive baking', group: 'Hard surface', level: 'Intermediate',
      path: 'ZModeler > Edge > Bevel, creases, or Deformation > Polish By Features',
      what: 'Every hard edge on the high-poly needs a rounded bevel, usually a little wider than in real life.',
      why: 'A perfectly sharp edge catches no highlight and has no width to record in a normal map. When you bake, the low-poly keeps a simple corner and the map supplies the roundness. If the bevel is narrower than a couple of texture pixels, it turns into noise or vanishes.',
      steps: [
        'Work out your texture density, for example 1024 pixels per meter.',
        'Make bevels at least 2 to 3 pixels wide at that density. At 1024 pixels per meter that is about 2 to 3 mm.',
        'On ZModeler parts, use the Bevel action or creases with Dynamic Subdivision.',
        'On Boolean results, use DynaMesh at a high resolution, then Polish By Features, on a copy.',
        'View the part at game distance and check that edges still catch light.'
      ],
      settings: 'The 2 to 3 pixel rule is a common studio guideline, not a ZBrush setting. Vary the width: machined steel is tight, cast or painted metal is softer.',
      use: 'Every weapon, vehicle and sci-fi panel in a high-to-low workflow.',
      warning: 'One bevel width everywhere looks like plastic. Change it by material and by how the part was made.',
      practice: { task: 'Bevel test strip.', steps: ['Make four copies of a cube.', 'Give them bevels of 0, 1, 3 and 8 mm at real scale.', 'Render them small and compare the highlights.'], check: ['You can name the narrowest bevel that still reads at game distance.'] },
      quiz: [
        Q('Edges look jagged and noisy after baking at 1024 pixels per meter. The high-poly bevels are 0.5 mm. What do you do?', ['Sharpen the edges', 'Delete the UVs', 'Add tertiary detail', 'Widen the bevels to 2 mm or more'], 3, '0.5 mm is about half a pixel, so the map cannot record it.'),
        Q('Why does a razor-sharp high-poly edge look fake?', ['It has too many polygons', 'It breaks symmetry', 'It gives no rounded area to catch a highlight', 'It cannot be exported'], 2, 'Real edges are slightly round, and that thin highlight tells the eye the object is solid.')
      ],
      diagram: 'zb-bevel'
    }
  ];

  const path = [
    { id: 'zb-stage-1', title: 'Get comfortable in ZBrush', level: 'Beginner', goal: 'Open ZBrush, draw a model, move around it, and save it without losing work.',
      lessons: ['zb-canvas', 'zb-navigation', 't183', 't167', 't114', 't113', 't169'],
      project: { title: 'A river stone', steps: ['Start from a PolyMesh3D sphere.', 'Shape one believable stone with Move and hPolish only.', 'Rotate through a full circle every minute.', 'Save it as a project, close ZBrush and open it again.'], check: ['It does not look like a dented ball from any side.', 'The project reopens with the model in Edit mode.'] } },
    { id: 'zb-stage-2', title: 'Sculpt strong forms', level: 'Beginner', goal: 'Block out a head or creature with clear masses, using a few core brushes.',
      lessons: ['zb-forms', 'zb-silhouette', 't23', 't107', 't108', 't175', 't19', 't21'],
      project: { title: 'A stylized skull', steps: ['Block the cranium and jaw with Move.', 'Cut the eye sockets and cheekbones with ClayBuildup.', 'Work with symmetry, then turn it off for the last ten minutes.', 'Check the silhouette in flat color.'], check: ['It reads as a skull at thumbnail size.', 'You used no brush smaller than an eye socket.'] } },
    { id: 'zb-stage-3', title: 'Build base meshes', level: 'Beginner', goal: 'Start any organic model with the method that suits it: DynaMesh, ZSpheres or Sculptris Pro.',
      lessons: ['zb-choose-base', 't11', 'zb-zspheres', 'zb-zsphere-creature', 'zb-adaptive-skin', 'zb-zsketch', 'zb-sculptris', 'zb-sculptris-settings', 'zb-sculptris-cleanup'],
      project: { title: 'A four-legged creature', steps: ['Lay out the armature with ZSpheres.', 'Make an Adaptive Skin and sculpt the primary forms.', 'Use Sculptris Pro to grow horns, ears or a tail tip.', 'Convert it to quads and project the detail back.'], check: ['The final mesh has at least four subdivision levels.', 'The silhouette matches the Sculptris Pro version.'] } },
    { id: 'zb-stage-4', title: 'Work with parts', level: 'Intermediate', goal: 'Organize a model made of many pieces and place repeated parts quickly.',
      lessons: ['t1', 't2', 't3', 't17', 't18', 't29', 't137', 'zb-insert-mesh', 't5'],
      project: { title: 'A helmet with details', steps: ['Make a helmet shell by extracting it from a head.', 'Add a strap, buckle, lining and rivets as separate SubTools.', 'Name each SubTool and give it clear polygroups.', 'Place the rivets with an IMM brush.'], check: ['Each material is a separate SubTool.', 'You can hide any part and what remains looks right.'] } },
    { id: 'zb-stage-5', title: 'Hard surface', level: 'Intermediate', goal: 'Model a clean mechanical prop with exact cuts and bevels that bake well.',
      lessons: ['zb-hard-plan', 't28', 't132', 't133', 't12', 't16', 't34', 'zb-boolean-order', 't151', 'zb-boolean-fix', 'zb-bevels', 't110'],
      project: { title: 'A sci-fi supply crate', steps: ['Block the crate and lid with ZModeler.', 'Cut the handles, vents and a lock recess with Live Boolean.', 'Add bolts with your IMM brush.', 'Give all edges a readable bevel.'], check: ['Make Boolean Mesh finishes with no errors.', 'Edges catch light at game distance.'] } },
    { id: 'zb-stage-6', title: 'Topology and subdivision', level: 'Intermediate', goal: 'Turn a finished sculpt into clean quads with levels, by ZRemesher or by hand.',
      lessons: ['zb-topology', 't10', 'zb-remesh-guides', 't64', 'zb-retopo', 'zb-retopo-patches', 't8', 't7', 'zb-project-levels'],
      project: { title: 'Retopologize your creature head', steps: ['Make a ZRemesher version with guide curves.', 'Make a second version of the eye and mouth area with the Retopo brush.', 'Compare the loops side by side.', 'Project the sculpt onto the better one.'], check: ['There are closed loops around the eyes and mouth.', 'Level 1 is all quads except where a triangle was a choice.'] } },
    { id: 'zb-stage-7', title: 'Surface detail', level: 'Advanced', goal: 'Add skin, wear and material detail that you can still adjust later.',
      lessons: ['t24', 't27', 't129', 't30', 't31', 't32', 'zb-skin', 'zb-wear'],
      project: { title: 'One face, two ages', steps: ['Add pores and wrinkles to your head on separate layers.', 'Set layer strengths for a young version.', 'Save it, then set them for an old version.', 'Render both under the same light.'], check: ['No layer erases the detail of another.', 'Pore direction changes across the face.'] } },
    { id: 'zb-stage-8', title: 'UVs, decimation and bakes', level: 'Advanced', goal: 'Prepare a high-poly and low-poly pair that bakes cleanly.',
      lessons: ['t35', 'zb-uv-editor', 't43', 'zb-texel', 't42', 'zb-bake-prep', 't36', 't162', 'zb-map-check'],
      project: { title: 'Bake the supply crate', steps: ['Make a low-poly and unwrap it.', 'Decimate the high-poly parts.', 'Match the names and bake a normal map.', 'Check it under a moving light.'], check: ['There are no black or rainbow patches at the seams.', 'Bolts and bevels read correctly.'] } },
    { id: 'zb-stage-9', title: 'Maya handoff and posing', level: 'Advanced', goal: 'Move models between ZBrush and Maya safely, and pose a multi-part character.',
      lessons: ['t163', 'zb-goz-setup', 'zb-goz-roundtrip', 'zb-goz-fix', 'zb-handoff', 't164', 'zb-pose', 'zb-zsphere-rig'],
      project: { title: 'Round trip and pose', steps: ['Send your creature to Maya with GoZ and add one edge loop.', 'Send it back and reproject the detail.', 'Pose it with Transpose Master on a new layer.', 'Export the neutral pose and the posed version.'], check: ['The size in Maya matches the size you planned.', 'Turning off the pose layer returns the neutral pose.'] } },
    { id: 'zb-stage-10', title: 'Finish an AAA asset', level: 'Advanced', goal: 'Take one asset from brief to engine-ready and present it.',
      lessons: ['zb-brief', 'zb-review', 't38', 't158'],
      project: { title: 'Portfolio asset', steps: ['Write a one-page brief for a prop or character bust.', 'Take it through every stage: blockout, high-poly, low-poly, UVs and bake.', 'Hold a review at each stage using the checklist lesson.', 'Present the final asset with its wireframe and maps.'], check: ['It meets the triangle and texture limits you set in the brief.', 'Someone else can open the files and understand the names.'] } }
  ];

  ACADEMY_ADD({ subject: 'zbrush', lessons, path });
})();
