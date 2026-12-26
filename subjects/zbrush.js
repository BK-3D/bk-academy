ACADEMY_ADD({
"subject": "zbrush",
"name": "ZBrush",
"lessons": [
{
"id": "t1",
"title": "SubTool management",
"group": "SubTools",
"path": "Tool > SubTool",
"what": "SubTools are separate editable meshes inside one Tool.",
"steps": [
"Select a mesh in the list",
"Use the eye icons to control visibility",
"Rename pieces by garment and component"
],
"settings": "Active mesh receives most edits; visibility also controls many multi-mesh operations.",
"use": "Keep shell, pockets, buckles and stitching independently editable.",
"warning": "Do not confuse hiding a SubTool with deleting it.",
"practice": "Organize a jacket into shell, cuffs, collar and pockets.",
"quiz": [
{
"q": "You press a brush on a visible pocket SubTool, but the jacket shell under it changes instead. What happened?",
"answers": [
"The shell is still the active SubTool",
"The pocket is hidden",
"The pocket has no polygroups"
],
"correct": 0,
"why": "Brushes edit the active SubTool. Alt-click the pocket, or pick it in the list, before sculpting."
},
{
"q": "What receives most sculpting edits?",
"answers": [
"Active SubTool",
"Every visible SubTool",
"The document background"
],
"correct": 0,
"why": "SubTools are separate editable meshes inside one Tool."
}
],
"diagram": "zd-subtools"
},
{
"id": "t2",
"title": "Append and Insert",
"group": "SubTools",
"path": "Tool > SubTool > Append / Insert",
"what": "Adds another Tool as a SubTool.",
"steps": [
"Choose Append or Insert",
"Select a mesh from the picker",
"Rename and position it"
],
"settings": "Append adds at the end; Insert adds near the selected SubTool.",
"use": "Add a zipper pull or buckle without changing the garment shell.",
"warning": "Check scale and orientation after insertion.",
"practice": "Add a separate belt loop to trousers.",
"quiz": [
{
"q": "You want a buckle to sit directly below the belt in the SubTool list. Which command fits?",
"answers": [
"Append, with the belt selected",
"Insert, with the belt selected",
"Duplicate, with the belt selected"
],
"correct": 1,
"why": "Insert places the new mesh next to the selected SubTool. Append sends it to the bottom of the list."
},
{
"q": "Which operation adds a separate mesh?",
"answers": [
"DynaMesh",
"Append",
"Smooth"
],
"correct": 1,
"why": "Adds another Tool as a SubTool."
}
],
"diagram": "zd-subtools"
},
{
"id": "t3",
"title": "Duplicate",
"group": "SubTools",
"path": "Tool > SubTool > Duplicate",
"what": "Copies the active SubTool.",
"steps": [
"Select source",
"Duplicate",
"Rename the copy before editing"
],
"settings": "The duplicate initially occupies the same position.",
"use": "Preserve a high-poly reference before retopology.",
"warning": "Overlapping duplicates can confuse projection.",
"practice": "Duplicate a garment and hide the original.",
"quiz": [
{
"q": "You are about to ZRemesh a sculpted sleeve and will need its folds afterwards. What do you do first?",
"answers": [
"Raise the target count so the folds survive",
"Mask the folds so ZRemesher skips them",
"Duplicate the sleeve and keep the copy as a projection source"
],
"correct": 2,
"why": "Remeshing discards the old topology and softens detail. A duplicate gives you something to project from."
},
{
"q": "Why duplicate before remeshing?",
"answers": [
"Automatically unwrap UVs",
"Bake a normal map",
"Preserve a reference"
],
"correct": 2,
"why": "Copies the active SubTool."
}
],
"diagram": "zd-subtools"
},
{
"id": "t4",
"title": "Split",
"group": "SubTools",
"path": "Tool > SubTool > Split",
"what": "Separates geometry into SubTools.",
"steps": [
"Choose a split method",
"Isolate or mask the intended region if required",
"Inspect resulting meshes"
],
"settings": "Groups Split uses polygroups; Split Hidden uses visibility; Split Masked Points uses masking.",
"use": "Separate pocket panels or hardware.",
"warning": "Splitting welded boundaries can create open edges.",
"practice": "Split a pocket group from a test garment.",
"quiz": [
{
"q": "A pocket flap is its own polygroup inside a larger mesh. Which command turns every group into a separate SubTool in one click?",
"answers": [
"Split To Parts",
"Groups Split",
"Split Hidden"
],
"correct": 1,
"why": "Groups Split reads polygroups. Split To Parts reads disconnected shells, so a connected flap would stay put."
},
{
"q": "What does Groups Split use?",
"answers": [
"Polygroups",
"Texture colors only",
"Brush size"
],
"correct": 0,
"why": "Separates geometry into SubTools."
}
],
"diagram": "zd-subtools"
},
{
"id": "t5",
"title": "Merge",
"group": "SubTools",
"path": "Tool > SubTool > Merge",
"what": "Combines meshes, either within the current Tool or into a new Tool depending on the command.",
"steps": [
"Save a copy",
"Arrange intended pieces",
"Use Merge Down to combine adjacent SubTools or Merge Visible to create a new Tool"
],
"settings": "Merge does not automatically fuse every overlapping surface.",
"use": "Consolidate compatible garment pieces before export.",
"warning": "Do not assume merged pieces share welded vertices.",
"practice": "Merge two test loops and inspect their islands.",
"quiz": [
{
"q": "After Merge Down, two sleeve halves still separate when you move one. Why?",
"answers": [
"The halves have different materials",
"Merge Down only works with DynaMesh on",
"Merging combined the SubTools but did not weld their borders"
],
"correct": 2,
"why": "A merged SubTool can still hold separate shells. Weld matching border points to join them."
},
{
"q": "Does merging guarantee welded topology?",
"answers": [
"Yes",
"No",
"Only when PolyFrame is off"
],
"correct": 1,
"why": "Combines meshes, either within the current Tool or into a new Tool depending on the command."
}
],
"diagram": "zd-subtools"
},
{
"id": "t6",
"title": "Extract",
"group": "SubTools",
"path": "Tool > SubTool > Extract",
"what": "Creates a new mesh from a masked region.",
"steps": [
"Mask the desired area",
"Set thickness and preview Extract",
"Accept the result"
],
"settings": "Thickness controls shell depth; preview before accepting.",
"use": "Build a reinforcement patch or pocket base.",
"warning": "Inspect borders and intersections; extraction is not final retopology.",
"practice": "Extract a knee reinforcement from a trouser leg.",
"quiz": [
{
"q": "You mask a knee area and press Extract, then switch tools, and the patch is gone. What was missed?",
"answers": [
"Pressing Accept to turn the preview into a SubTool",
"Clearing the mask before extracting",
"Turning on PolyFrame before extracting"
],
"correct": 0,
"why": "Extract shows a preview until you press Accept."
},
{
"q": "What defines the extracted region?",
"answers": [
"Material",
"Light direction",
"Mask"
],
"correct": 2,
"why": "Creates a new mesh from a masked region."
}
],
"diagram": "zd-subtools"
},
{
"id": "t7",
"title": "Project All",
"group": "SubTools",
"path": "Tool > SubTool > Project > Project All",
"what": "Transfers surface detail from visible source meshes to the active target.",
"steps": [
"Keep reference and target visible",
"Select target",
"Project gradually at successive subdivision levels"
],
"settings": "Dist controls search distance; start small and increase only when needed.",
"use": "Recover Marvelous Designer folds after rebuilding topology.",
"warning": "Nearby layers may project onto the wrong surface.",
"practice": "Project a single pocket panel in isolation.",
"quiz": [
{
"q": "Project All makes a pocket pick up spikes from the shell behind it. What is the best first fix?",
"answers": [
"Raise Dist so it reaches further",
"Show every SubTool so it has more to sample",
"Show only the source and target, and lower Dist"
],
"correct": 2,
"why": "Projection grabs whatever visible surface is in range. Isolate the pair and shorten the reach."
},
{
"q": "How can you reduce cross-layer projection?",
"answers": [
"Isolate relevant source and target",
"Show every garment layer",
"Maximize distance immediately"
],
"correct": 0,
"why": "Transfers surface detail from visible source meshes to the active target."
}
],
"diagram": "zd-subtools"
},
{
"id": "t8",
"title": "Subdivision",
"group": "Geometry",
"path": "Tool > Geometry > Divide",
"what": "Adds polygon density while retaining a subdivision hierarchy.",
"steps": [
"Start with clean base topology",
"Divide with smoothing as desired",
"Switch levels to edit broad or fine shapes"
],
"settings": "Smt controls smoothing during Divide; inspect UV smoothing options separately.",
"use": "Keep a usable base mesh and sculpt detailed folds at higher levels.",
"warning": "Do not delete lower levels if you need the game-ready base.",
"practice": "Divide a quad panel twice and inspect its silhouette.",
"quiz": [
{
"q": "You need to fix a sleeve's overall shape without wrecking its stitching detail. Where do you work?",
"answers": [
"At a low subdivision level, then step back up",
"At the highest level with a large Move brush",
"On a DynaMesh copy of the sleeve"
],
"correct": 0,
"why": "Low levels carry the broad form. The stored detail follows when you step back up."
},
{
"q": "What does a subdivision hierarchy preserve?",
"answers": [
"All original triangle edges unchanged",
"Relationship between mesh levels",
"Only texture resolution"
],
"correct": 1,
"why": "Adds polygon density while retaining a subdivision hierarchy."
}
],
"diagram": "zd-geometry"
},
{
"id": "t9",
"title": "Reconstruct Subdiv",
"group": "Geometry",
"path": "Tool > Geometry > Reconstruct Subdiv",
"what": "Attempts to recover a lower subdivision level from compatible topology.",
"steps": [
"Select a mesh with compatible subdivided topology",
"Run Reconstruct Subdiv",
"Inspect the recovered level"
],
"settings": "Requires suitable topology; arbitrary remeshed meshes may fail.",
"use": "Recover a base from a mesh subdivided in Maya when topology permits.",
"warning": "It is not a general-purpose decimator.",
"practice": "Subdivide a quad mesh externally and test reconstruction.",
"quiz": [
{
"q": "Which mesh is the best candidate for Reconstruct Subdiv?",
"answers": [
"A DynaMesh sculpt",
"A quad mesh that was subdivided in Maya",
"A decimated scan"
],
"correct": 1,
"why": "It can only undo a regular subdivision pattern. DynaMesh and decimated meshes do not have one."
},
{
"q": "When is reconstruction likely to work?",
"answers": [
"On every DynaMesh",
"On any triangle soup",
"On compatible subdivision topology"
],
"correct": 2,
"why": "Attempts to recover a lower subdivision level from compatible topology."
}
],
"diagram": "zd-geometry"
},
{
"id": "t10",
"title": "ZRemesher",
"group": "Geometry",
"path": "Tool > Geometry > ZRemesher",
"what": "Generates new predominantly quad topology.",
"steps": [
"Duplicate the source",
"Set a target count and boundary options",
"Run and inspect the result"
],
"settings": "Target Polygons Count is approximate; KeepGroups and FreezeBorder can help preserve constraints but may limit flow.",
"use": "Remesh flattened garment panels before Maya cleanup.",
"warning": "It does not guarantee matching seam vertex counts or preserved UVs.",
"practice": "Remesh a flattened sleeve and compare border topology.",
"quiz": [
{
"q": "After ZRemeshing a front and a back panel separately, what must you still check before sewing them in Maya?",
"answers": [
"That both seam borders have matching vertex counts",
"That both panels have the same polygroup color",
"That both panels use the same material"
],
"correct": 0,
"why": "ZRemesher solves each panel on its own, so the seam counts can differ."
},
{
"q": "What is ZRemesher primarily for?",
"answers": [
"Rebuilding topology",
"Painting color",
"Adding stitches"
],
"correct": 0,
"why": "Generates new predominantly quad topology."
}
],
"diagram": "zd-geometry"
},
{
"id": "t11",
"title": "DynaMesh",
"group": "Geometry",
"path": "Tool > Geometry > DynaMesh",
"what": "Resamples a mesh into new topology for sculpting volumes.",
"steps": [
"Duplicate source",
"Choose resolution",
"Activate DynaMesh and refresh as needed"
],
"settings": "Resolution depends on object scale; thin surfaces may vanish or fuse.",
"use": "Block out bulky accessories or rough sculpt volumes.",
"warning": "Avoid on final thin garment shells and UV-dependent meshes.",
"practice": "Test two overlapping closed forms at several resolutions.",
"quiz": [
{
"q": "You DynaMesh a thin collar and holes appear. What is the most likely reason?",
"answers": [
"The collar has too many polygroups",
"The cloth is thinner than the resolution can capture",
"The collar was masked"
],
"correct": 1,
"why": "DynaMesh rebuilds volume. Walls thinner than its sampling vanish or fuse."
},
{
"q": "What is a risk on thin clothing?",
"answers": [
"Automatic perfect UVs",
"Loss or fusion of thin surfaces",
"Guaranteed seam correspondence"
],
"correct": 1,
"why": "Resamples a mesh into new topology for sculpting volumes."
}
],
"diagram": "zd-geometry"
},
{
"id": "t12",
"title": "Crease",
"group": "Geometry",
"path": "Tool > Geometry > Crease",
"what": "Marks edges to resist subdivision smoothing.",
"steps": [
"Identify edges or groups",
"Apply an appropriate crease operation",
"Subdivide and inspect"
],
"settings": "CreaseLvl controls how many subdivision levels retain the crease; angle/group methods target different edges.",
"use": "Maintain pocket openings and crisp panel borders.",
"warning": "Over-creasing produces unnaturally sharp fabric edges.",
"practice": "Crease a pocket border and compare subdivision results.",
"quiz": [
{
"q": "A creased pocket edge stays sharp for two levels, then rounds at the third. Which control explains this?",
"answers": [
"Smt",
"SDiv",
"CreaseLvl"
],
"correct": 2,
"why": "CreaseLvl caps how many subdivision levels keep the crease sharp."
},
{
"q": "What does creasing affect?",
"answers": [
"Material color",
"Mask visibility",
"Subdivision edge sharpness"
],
"correct": 2,
"why": "Marks edges to resist subdivision smoothing."
}
],
"diagram": "zd-geometry"
},
{
"id": "t13",
"title": "Panel Loops",
"group": "Geometry",
"path": "Tool > Geometry > EdgeLoop > Panel Loops",
"what": "Builds thickness and bevels around polygroup panels.",
"steps": [
"Prepare clean groups and borders",
"Set thickness and bevel",
"Run on a duplicate"
],
"settings": "Thickness, Polish, Bevel, Elevation and Loops influence profile and topology; values are scale dependent.",
"use": "Create thickness for pocket flaps and reinforcement panels.",
"warning": "Do not use across welded garment seams unless separation is intended.",
"practice": "Test a single patch before processing an entire jacket.",
"quiz": [
{
"q": "Panel Loops turned a jacket into many thick separate plates. What drove where the plates were cut?",
"answers": [
"The UV islands",
"The polygroups",
"The mask"
],
"correct": 1,
"why": "Panel Loops builds one panel per polygroup, or from the visible polygons."
},
{
"q": "What determines panel boundaries?",
"answers": [
"Polygroups",
"Brush alpha",
"Camera angle"
],
"correct": 0,
"why": "Builds thickness and bevels around polygroup panels."
}
],
"diagram": "zd-geometry"
},
{
"id": "t14",
"title": "Group Loops",
"group": "Geometry",
"path": "Tool > Geometry > EdgeLoop > Group Loops",
"what": "Adds topology around polygroup boundaries.",
"steps": [
"Create useful groups",
"Set loops and polish",
"Run and inspect corners"
],
"settings": "More loops add density; polish can alter the silhouette.",
"use": "Create supporting topology around a reinforcement panel.",
"warning": "Check that borders remain compatible with neighboring panels.",
"practice": "Compare one and two loops on a test patch.",
"quiz": [
{
"q": "You want clean supporting edges along a color boundary between two polygroups. What do you use?",
"answers": [
"Close Holes",
"Divide",
"Group Loops"
],
"correct": 2,
"why": "Group Loops adds edge loops that follow polygroup borders."
},
{
"q": "Where are loops added?",
"answers": [
"Around every UV pixel",
"Around polygroup borders",
"Only at the origin"
],
"correct": 1,
"why": "Adds topology around polygroup boundaries."
}
],
"diagram": "zd-geometry"
},
{
"id": "t15",
"title": "Weld Points",
"group": "Geometry",
"path": "Tool > Geometry > Modify Topology > WeldPoints",
"what": "Joins sufficiently close compatible vertices.",
"steps": [
"Inspect open borders",
"Save duplicate",
"Weld and verify topology"
],
"settings": "Weld distance is scale dependent; matching positions are necessary.",
"use": "Repair coincident garment seam vertices.",
"warning": "Welding cannot reliably fix mismatched vertex counts.",
"practice": "Test two strips with matching border points.",
"quiz": [
{
"q": "Two borders will not weld cleanly although they touch. What do you check first?",
"answers": [
"Whether their border points line up one to one",
"Whether both sides share a material",
"Whether symmetry is on"
],
"correct": 0,
"why": "Welding joins points that coincide. Mismatched counts or positions leave gaps."
},
{
"q": "What must you verify before welding?",
"answers": [
"Material brightness",
"Document size",
"Border correspondence"
],
"correct": 2,
"why": "Joins sufficiently close compatible vertices."
}
],
"diagram": "zd-geometry"
},
{
"id": "t16",
"title": "Dynamic Subdivision",
"group": "Geometry",
"path": "Tool > Geometry > Dynamic Subdiv",
"what": "Previews smoothed subdivision without initially committing the geometry.",
"steps": [
"Enable Dynamic",
"Adjust SmoothSubdiv and related controls",
"Inspect or apply only when needed"
],
"settings": "Preview density is distinct from stored subdivision levels.",
"use": "Preview a low-poly buckle or pouch before committing.",
"warning": "Do not assume the preview is already exported geometry.",
"practice": "Compare base wireframe with dynamic preview.",
"quiz": [
{
"q": "A mesh looks smooth in Dynamic Subdiv but exports blocky. Why?",
"answers": [
"The export used the wrong material",
"PolyFrame was on during export",
"The smoothing was a preview and was never applied"
],
"correct": 2,
"why": "Dynamic Subdiv shows virtual polygons. Apply it, or use real divisions, when you need them."
},
{
"q": "Is dynamic preview necessarily stored geometry?",
"answers": [
"No",
"Yes",
"Only with a mask"
],
"correct": 0,
"why": "Previews smoothed subdivision without initially committing the geometry."
}
],
"diagram": "zd-geometry"
},
{
"id": "t17",
"title": "Auto Groups",
"group": "Polygroups",
"path": "Tool > Polygroups > Auto Groups",
"what": "Assigns groups based on disconnected mesh islands.",
"steps": [
"Select a mesh with islands",
"Run Auto Groups",
"Enable PolyFrame to inspect"
],
"settings": "Connected surfaces normally remain together.",
"use": "Identify separate hardware islands inside one SubTool.",
"warning": "It does not automatically detect every sewn fabric panel.",
"practice": "Group disconnected belt loops.",
"quiz": [
{
"q": "You run Auto Groups on a jacket and get one single group. What does that tell you?",
"answers": [
"The jacket is one connected surface",
"The jacket has no UVs",
"The jacket is too dense"
],
"correct": 0,
"why": "Auto Groups makes one group per disconnected island, so welded panels stay together."
},
{
"q": "What does Auto Groups identify?",
"answers": [
"Every wrinkle",
"Disconnected islands",
"Every material automatically"
],
"correct": 1,
"why": "Assigns groups based on disconnected mesh islands."
}
],
"diagram": "zd-polygroups"
},
{
"id": "t18",
"title": "Group Visible",
"group": "Polygroups",
"path": "Tool > Polygroups > Group Visible",
"what": "Assigns one group to visible polygons.",
"steps": [
"Isolate the desired polygons",
"Run Group Visible",
"Reveal all geometry"
],
"settings": "Hidden polygons retain their existing groups.",
"use": "Define a cuff or pocket panel manually.",
"warning": "Ensure only intended polygons are visible.",
"practice": "Create a group for a collar.",
"quiz": [
{
"q": "You want the collar as its own polygroup. What do you do before Group Visible?",
"answers": [
"Mask everything except the collar",
"Hide everything except the collar",
"Split the collar into a SubTool"
],
"correct": 1,
"why": "Group Visible gives one group to whatever is currently visible."
},
{
"q": "What geometry is grouped?",
"answers": [
"All hidden polygons",
"Only masked pixels",
"Visible polygons"
],
"correct": 2,
"why": "Assigns one group to visible polygons."
}
],
"diagram": "zd-polygroups"
},
{
"id": "t19",
"title": "Masking basics",
"group": "Masking",
"path": "Tool > Masking",
"what": "A mask protects vertices from many edits in proportion to mask strength.",
"steps": [
"Hold Ctrl and paint a mask",
"Invert or clear as needed",
"Apply an edit to unmasked region"
],
"settings": "Blur softens transitions; sharpen increases contrast; inverse swaps protected and editable areas.",
"use": "Protect seam borders while sculpting folds.",
"warning": "A mask does not physically split geometry.",
"practice": "Mask a cuff and inflate adjacent cloth slightly.",
"quiz": [
{
"q": "You masked a cuff, and now you want to move only the cuff. What is missing?",
"answers": [
"Inverting the mask",
"Blurring the mask",
"Growing the mask"
],
"correct": 0,
"why": "A mask protects. Invert it so everything except the cuff is protected."
},
{
"q": "Which area is normally protected?",
"answers": [
"Masked area",
"Unmasked area",
"All hidden SubTools"
],
"correct": 0,
"why": "A mask protects vertices from many edits in proportion to mask strength."
}
],
"diagram": "zd-masking"
},
{
"id": "t20",
"title": "Mask by Cavity",
"group": "Masking",
"path": "Tool > Masking > Mask By Cavity",
"what": "Derives a mask from recessed surface features.",
"steps": [
"Use sufficiently dense geometry",
"Apply cavity masking",
"Inspect and adjust contrast"
],
"settings": "Results depend on geometry density and cavity settings.",
"use": "Isolate recessed seam details for subtle surface edits.",
"warning": "Low-density meshes may give poor results.",
"practice": "Compare cavity masking on a flat and sculpted seam.",
"quiz": [
{
"q": "Mask By Cavity gives a blotchy result on a low-poly seam. What helps most?",
"answers": [
"A darker material",
"More real detail and density in the mesh",
"A larger brush"
],
"correct": 1,
"why": "Cavity masking reads the actual surface. Without enough points there is little to read."
},
{
"q": "What drives cavity masking?",
"answers": [
"UV island names",
"Surface recesses",
"Camera focal length"
],
"correct": 1,
"why": "Derives a mask from recessed surface features."
}
],
"diagram": "zd-masking"
},
{
"id": "t21",
"title": "Visibility and isolation",
"group": "Visibility",
"path": "Tool > Visibility / Ctrl+Shift selection brushes",
"what": "Temporarily hides polygons to isolate working regions.",
"steps": [
"Choose a selection brush",
"Use Ctrl+Shift to isolate regions",
"Reveal all before operations that require full mesh"
],
"settings": "Selection brush behavior varies; hidden geometry is not deleted.",
"use": "Focus on one pocket or garment panel.",
"warning": "Delete Hidden is destructive, unlike ordinary hiding.",
"practice": "Isolate a single polygroup and restore all.",
"quiz": [
{
"q": "You isolated one polygroup and now the rest of the garment seems gone. How do you get it back?",
"answers": [
"Press Clear Mask",
"Use Close Holes",
"Ctrl+Shift-click empty canvas"
],
"correct": 2,
"why": "Hidden polygons still exist. Ctrl+Shift-clicking empty canvas shows them all again."
},
{
"q": "Does hiding delete polygons?",
"answers": [
"Yes",
"Only when masked",
"No"
],
"correct": 2,
"why": "Temporarily hides polygons to isolate working regions."
}
],
"diagram": "zd-visibility"
},
{
"id": "t22",
"title": "Inflate and Polish",
"group": "Deformation",
"path": "Tool > Deformation",
"what": "Global or masked shape changes alter surface volume or smoothness.",
"steps": [
"Duplicate the mesh",
"Mask protected areas",
"Apply small changes and inspect"
],
"settings": "Inflate moves vertices along surface normals; polish methods differ in feature preservation.",
"use": "Adjust cloth puffiness and smooth artifacts.",
"warning": "Large values can distort seams and cause intersections.",
"practice": "Inflate a padded patch slightly.",
"quiz": [
{
"q": "You inflate a padded vest and the layers poke through each other. What should you do differently?",
"answers": [
"Raise the value and polish afterwards",
"Use smaller values and mask nearby areas",
"Turn on Double before inflating"
],
"correct": 1,
"why": "Inflate pushes along normals, so close layers collide quickly. Work in small steps."
},
{
"q": "Which operation changes volume along normals?",
"answers": [
"Inflate",
"Group Visible",
"UV Master"
],
"correct": 0,
"why": "Global or masked shape changes alter surface volume or smoothness."
}
],
"diagram": "zd-deformation"
},
{
"id": "t23",
"title": "Move brush",
"group": "Brushes",
"path": "Brush > Move",
"what": "Repositions a region of vertices using a brush falloff.",
"steps": [
"Choose Move",
"Set brush size for the region",
"Make broad silhouette corrections"
],
"settings": "Draw Size and Focal Shift affect reach and falloff.",
"use": "Adjust garment silhouette without resimulating cloth.",
"warning": "Small brush strokes on low density can create spikes.",
"practice": "Improve a sleeve silhouette at low subdivision.",
"quiz": [
{
"q": "Your sleeve silhouette is too narrow. Which setup suits the fix?",
"answers": [
"Move brush, small size, top subdivision level",
"DamStandard, large size, any level",
"Move brush, large size, low subdivision level"
],
"correct": 2,
"why": "Broad shape changes want a wide brush and few points, which avoids lumps."
},
{
"q": "What should you prioritize with Move?",
"answers": [
"Tiny fabric weave",
"Broad shape",
"UV export"
],
"correct": 1,
"why": "Repositions a region of vertices using a brush falloff."
}
],
"diagram": "zd-brushes"
},
{
"id": "t24",
"title": "DamStandard",
"group": "Brushes",
"path": "Brush > DamStandard",
"what": "Creates narrow recessed or raised sculpted lines depending on direction.",
"steps": [
"Choose brush",
"Adjust size and intensity",
"Use light controlled strokes"
],
"settings": "ZSub/ZAdd direction, intensity and LazyMouse influence seam shape.",
"use": "Sculpt subtle seam grooves and compressed folds.",
"warning": "Deep uniform grooves can make fabric look carved from stone.",
"practice": "Sculpt a short seam with varying intensity.",
"quiz": [
{
"q": "A DamStandard seam looks like it is carved in stone. What makes it read as cloth?",
"answers": [
"Vary depth and soften parts of the line",
"Repeat the stroke at full intensity",
"Add a second identical line beside it"
],
"correct": 0,
"why": "Real seams change depth as the fabric puckers and relaxes."
},
{
"q": "What is a typical use?",
"answers": [
"Retopology",
"Material assignment",
"Recessed seam lines"
],
"correct": 2,
"why": "Creates narrow recessed or raised sculpted lines depending on direction."
}
],
"diagram": "zd-brushes"
},
{
"id": "t25",
"title": "LazyMouse",
"group": "Stroke",
"path": "Stroke > LazyMouse",
"what": "Stabilizes strokes using a trailing cursor and spacing behavior.",
"steps": [
"Enable LazyMouse",
"Adjust radius and step",
"Test a curved seam"
],
"settings": "LazyRadius controls lag; LazyStep affects sampling spacing.",
"use": "Maintain smooth, consistent seam strokes.",
"warning": "Too much lag makes corners hard to control.",
"practice": "Draw a curved seam with and without LazyMouse.",
"quiz": [
{
"q": "Your long topstitch line wobbles. Which setting do you try first?",
"answers": [
"Raise Focal Shift",
"Lower the subdivision level",
"Turn on LazyMouse and raise LazyRadius a little"
],
"correct": 2,
"why": "LazyMouse drags the brush behind the cursor, which filters out hand shake."
},
{
"q": "What does LazyMouse primarily improve?",
"answers": [
"Stroke stability",
"UV packing",
"Mesh welding"
],
"correct": 0,
"why": "Stabilizes strokes using a trailing cursor and spacing behavior."
}
],
"diagram": "zd-stroke"
},
{
"id": "t26",
"title": "Curve brushes",
"group": "Stroke",
"path": "Stroke > Curve / Brush curve presets",
"what": "Uses a curve path for supported brush behavior.",
"steps": [
"Select a curve-compatible brush",
"Draw a path",
"Adjust curve controls and finalize"
],
"settings": "CurveStep and brush-specific settings affect placement and repetition.",
"use": "Place repeated stitches, piping or zipper geometry.",
"warning": "Check spacing around tight curves and avoid unwanted overlaps.",
"practice": "Create a short repeated stitch line.",
"quiz": [
{
"q": "Your curve-based stitches overlap on a tight corner. What do you adjust?",
"answers": [
"The spacing, with Curve Step",
"The material on the stitch",
"The polygroups under the curve"
],
"correct": 0,
"why": "Curve Step sets the distance between repeats along the curve."
},
{
"q": "What controls the path of repeated detail?",
"answers": [
"Material palette",
"Curve",
"Document zoom"
],
"correct": 1,
"why": "Uses a curve path for supported brush behavior."
}
],
"diagram": "zd-stroke"
},
{
"id": "t27",
"title": "Alpha basics",
"group": "Alpha",
"path": "Alpha palette",
"what": "Grayscale brush inputs modulate sculpting or painting effects.",
"steps": [
"Import or select an alpha",
"Choose a suitable stroke",
"Test on a dense plane"
],
"settings": "MidValue and brush direction affect displacement; black/white conventions depend on setup.",
"use": "Apply seams, stitches and fabric details.",
"warning": "Do not assume black is always neutral for signed displacement.",
"practice": "Test a seam alpha on a flat patch.",
"quiz": [
{
"q": "A stamped alpha raises a square plate around your fabric patch. What is the likely cause?",
"answers": [
"Its resolution is too high",
"Its background value is not the neutral height",
"The brush uses the FreeHand stroke"
],
"correct": 1,
"why": "A background that is not neutral displaces the surface too. Adjust MidValue or fix the image."
},
{
"q": "What does an alpha modulate?",
"answers": [
"SubTool names",
"File size only",
"Brush effect"
],
"correct": 2,
"why": "Grayscale brush inputs modulate sculpting or painting effects."
}
],
"diagram": "zd-alpha"
},
{
"id": "t28",
"title": "ZModeler",
"group": "ZModeler",
"path": "Brush > ZModeler",
"what": "Context-sensitive polygon modeling brush for points, edges and faces.",
"steps": [
"Select ZModeler",
"Hover a point, edge or polygon",
"Press Space to choose action and target"
],
"settings": "Action and target depend on hovered component; QMesh, Insert and Bridge serve different purposes.",
"use": "Clean low-poly pocket geometry and support loops.",
"warning": "Confirm target scope before clicking.",
"practice": "Insert an edge loop on a simple quad strip.",
"quiz": [
{
"q": "ZModeler moves a whole ring of faces when you wanted one. What do you change?",
"answers": [
"The target, in the Space menu",
"The draw size",
"The polygroup color"
],
"correct": 0,
"why": "The action says what happens. The target says how many components it happens to."
},
{
"q": "How do you open context actions?",
"answers": [
"Hover component and press Space",
"Press Ctrl+S",
"Open LightBox"
],
"correct": 0,
"why": "Context-sensitive polygon modeling brush for points, edges and faces."
}
],
"diagram": "zd-zmodeler"
},
{
"id": "t29",
"title": "Gizmo 3D",
"group": "Gizmo",
"path": "Transform > Gizmo 3D / W,E,R",
"what": "Transforms geometry using interactive axes and handles.",
"steps": [
"Activate Move, Scale or Rotate",
"Position pivot as needed",
"Manipulate axes"
],
"settings": "Masks affect transform influence; pivot placement determines rotation center.",
"use": "Align buckles, pockets and individual garment components.",
"warning": "Check whether multiple SubTools are selected before transforming.",
"practice": "Align a buckle to a strap.",
"quiz": [
{
"q": "A buckle swings around a far-off point when you rotate it. What do you fix?",
"answers": [
"The buckle's subdivision level",
"The Gizmo pivot position",
"The camera's perspective"
],
"correct": 1,
"why": "Rotation happens around the pivot. Center it on the mesh first."
},
{
"q": "What determines rotation center?",
"answers": [
"Alpha thumbnail",
"Pivot",
"Material roughness"
],
"correct": 1,
"why": "Transforms geometry using interactive axes and handles."
}
],
"diagram": "zd-gizmo"
},
{
"id": "t30",
"title": "Layers",
"group": "Layers",
"path": "Tool > Layers",
"what": "Stores sculpt changes separately with adjustable intensity.",
"steps": [
"Use compatible subdivision setup",
"Create a layer and record details",
"Stop recording and adjust intensity"
],
"settings": "Layers require stable topology; intensity blends recorded changes.",
"use": "Separate wrinkles, seams and wear passes.",
"warning": "Avoid topology changes while relying on layers.",
"practice": "Create a fold layer and compare intensity values.",
"quiz": [
{
"q": "You sculpted folds on a layer and they look too strong. What is the least destructive fix?",
"answers": [
"Smooth the whole mesh",
"Delete the highest level",
"Lower the layer's intensity"
],
"correct": 2,
"why": "Layer intensity scales the recorded change and stays adjustable."
},
{
"q": "What is the main benefit?",
"answers": [
"Automatic retopology",
"Permanent texture export",
"Adjustable non-destructive detail"
],
"correct": 2,
"why": "Stores sculpt changes separately with adjustable intensity."
}
],
"diagram": "zd-layers"
},
{
"id": "t31",
"title": "Morph Target",
"group": "Morph Target",
"path": "Tool > Morph Target > StoreMT",
"what": "Stores vertex positions for comparison or restoration.",
"steps": [
"Store a target before sculpting",
"Make an edit",
"Use Morph brush or Switch as appropriate"
],
"settings": "Requires matching vertex count and order.",
"use": "Remove unwanted seam or fabric detail locally.",
"warning": "Topology changes invalidate the stored correspondence.",
"practice": "Store a patch, sculpt a groove, then restore part of it.",
"quiz": [
{
"q": "You stored a morph target, then ran ZRemesher. What happens to the target?",
"answers": [
"It is remeshed along with the mesh",
"It no longer matches the mesh and cannot be used",
"It becomes a new layer"
],
"correct": 1,
"why": "A morph target stores positions per point. New topology means different points."
},
{
"q": "What must remain compatible?",
"answers": [
"Vertex correspondence",
"Material color",
"Document dimensions"
],
"correct": 0,
"why": "Stores vertex positions for comparison or restoration."
}
],
"diagram": "zd-morph-target"
},
{
"id": "t32",
"title": "Surface Noise",
"group": "Surface",
"path": "Tool > Surface > Noise",
"what": "Applies procedural or alpha-based surface preview and optional geometry displacement.",
"steps": [
"Open NoiseMaker",
"Choose scale and strength",
"Preview and apply to mesh only if appropriate"
],
"settings": "UV or 3D mapping changes placement; sufficient density is needed for applied detail.",
"use": "Create subtle Cordura, ripstop or woven fabric texture.",
"warning": "Do not bake excessive weave into a low-density mesh.",
"practice": "Compare fabric noise on different subdivision levels.",
"quiz": [
{
"q": "You applied a fine weave and only see soft mush. Why?",
"answers": [
"The weave alpha was imported in gray",
"The noise was previewed first",
"The mesh has too few polygons to hold the weave"
],
"correct": 2,
"why": "Applied noise can only move points that exist."
},
{
"q": "What is needed for actual geometric weave?",
"answers": [
"Only a larger canvas",
"Sufficient mesh density",
"A darker material"
],
"correct": 1,
"why": "Applies procedural or alpha-based surface preview and optional geometry displacement."
}
],
"diagram": "zd-surface"
},
{
"id": "t33",
"title": "Cloth Dynamics",
"group": "Dynamics",
"path": "Dynamics palette",
"what": "Simulates mesh movement using gravity, collision and cloth-related controls.",
"steps": [
"Duplicate a suitable mesh",
"Configure collision and simulation settings",
"Run a short test"
],
"settings": "Simulation behavior depends on topology, scale, gravity and collision setup.",
"use": "Add secondary sag and compression to fabric.",
"warning": "Thin layers and complex collisions may intersect; use short tests.",
"practice": "Drape a test panel over a simple collider.",
"quiz": [
{
"q": "A simulated cape falls straight through the shoulders. What do you check first?",
"answers": [
"Collision setup for the body",
"The cape's polypaint",
"The render settings"
],
"correct": 0,
"why": "Without working collision, nothing stops the cloth."
},
{
"q": "What affects cloth simulation?",
"answers": [
"Only PolyPaint",
"Only file name",
"Topology and collision setup"
],
"correct": 2,
"why": "Simulates mesh movement using gravity, collision and cloth-related controls."
}
],
"diagram": "zd-dynamics"
},
{
"id": "t34",
"title": "Live Boolean",
"group": "Boolean",
"path": "Render > Render Booleans > Live Boolean / Tool > SubTool",
"what": "Previews additive, subtractive and intersecting SubTool volumes.",
"steps": [
"Arrange closed input meshes",
"Set Boolean operation icons",
"Enable Live Boolean and inspect"
],
"settings": "Make Boolean Mesh generates a new result Tool; preview itself does not finalize topology.",
"use": "Cut hardware slots and buckle openings.",
"warning": "Thin open fabric shells can produce invalid results.",
"practice": "Cut a slot through a test buckle.",
"quiz": [
{
"q": "Your Live Boolean slot looks right but the exported buckle has no slot. What was skipped?",
"answers": [
"Group Loops",
"Store Config",
"Make Boolean Mesh"
],
"correct": 2,
"why": "Live Boolean is a preview. Make Boolean Mesh builds the real result."
},
{
"q": "Does Live Boolean preview finalize the mesh?",
"answers": [
"No",
"Yes",
"Only with PolyFrame"
],
"correct": 0,
"why": "Previews additive, subtractive and intersecting SubTool volumes."
}
],
"diagram": "zd-boolean"
},
{
"id": "t35",
"title": "UV Map",
"group": "UVs and maps",
"path": "Tool > UV Map",
"what": "Controls UV-related settings and UV operations.",
"steps": [
"Check imported UVs",
"Choose map size",
"Use appropriate UV operations only on a copy"
],
"settings": "Map size affects generated texture resolution, not mesh density.",
"use": "Retain Marvelous or Maya UVs for texturing and baking.",
"warning": "Do not overwrite carefully laid-out garment UVs unintentionally.",
"practice": "Inspect a UV-mapped pocket before and after subdivision.",
"quiz": [
{
"q": "You raise UV Map size from 2048 to 4096. What changes?",
"answers": [
"The pixel size of maps ZBrush creates",
"The number of polygons",
"The layout of the UV islands"
],
"correct": 0,
"why": "Map size is texture resolution only. Islands and geometry stay the same."
},
{
"q": "What does map size control?",
"answers": [
"Polygon count",
"Texture resolution",
"Seam vertex positions"
],
"correct": 1,
"why": "Controls UV-related settings and UV operations."
}
],
"diagram": "zd-uvs-and-maps"
},
{
"id": "t36",
"title": "Normal Map",
"group": "UVs and maps",
"path": "Tool > Normal Map",
"what": "Generates a tangent or object-space normal map from supported subdivision data.",
"steps": [
"Prepare UVs and subdivision hierarchy",
"Set normal map options",
"Create and export the map"
],
"settings": "Confirm tangent space, channel orientation and target engine requirements.",
"use": "Transfer high-poly seam and fabric detail to a game mesh.",
"warning": "Validate DirectX orientation in the target pipeline rather than assuming defaults.",
"practice": "Bake a small raised seam and test under moving light.",
"quiz": [
{
"q": "Lighting on a baked seam looks inverted in the engine: raised parts look sunken. What do you suspect?",
"answers": [
"The map's resolution",
"The normal map's green channel direction",
"The mesh's polygroups"
],
"correct": 1,
"why": "OpenGL and DirectX style normal maps flip the green channel. Match your engine."
},
{
"q": "What should you verify for engine compatibility?",
"answers": [
"Document color only",
"SubTool name",
"Normal orientation and tangent basis"
],
"correct": 2,
"why": "Generates a tangent or object-space normal map from supported subdivision data."
}
],
"diagram": "zd-uvs-and-maps"
},
{
"id": "t37",
"title": "PolyPaint",
"group": "UVs and maps",
"path": "Tool > Polypaint / Brush RGB",
"what": "Stores color on mesh vertices.",
"steps": [
"Enable Colorize",
"Use RGB painting with sculpting disabled if desired",
"Convert to texture if needed"
],
"settings": "Color resolution depends on vertex density.",
"use": "Block out fabric colors or material ID regions.",
"warning": "PolyPaint is not inherently a UV texture.",
"practice": "Paint two material regions and inspect at different levels.",
"quiz": [
{
"q": "Your painted edge looks jagged and blurry on a sleeve. What limits it?",
"answers": [
"The number of points in the mesh",
"The UV map size",
"The material"
],
"correct": 0,
"why": "Polypaint stores one color per vertex, so density is its resolution."
},
{
"q": "What stores PolyPaint color?",
"answers": [
"Vertices",
"Only UV pixels",
"Light sources"
],
"correct": 0,
"why": "Stores color on mesh vertices."
}
],
"diagram": "zd-uvs-and-maps"
},
{
"id": "t38",
"title": "Material and BPR",
"group": "Rendering",
"path": "Material / Render > BPR",
"what": "Materials define display response; BPR renders a preview of the model.",
"steps": [
"Choose a neutral material",
"Set lighting",
"Run BPR and inspect"
],
"settings": "MatCaps embed lighting appearance; standard materials respond differently to lights.",
"use": "Inspect seam and fold quality under readable shading.",
"warning": "A beautiful render is not proof of correct topology.",
"practice": "Compare a garment under two neutral materials.",
"quiz": [
{
"q": "A wrinkle looks great in one MatCap and flat in another. What should you conclude?",
"answers": [
"The wrinkle's geometry changed",
"Judge form in a neutral material and several angles",
"The mesh needs new UVs"
],
"correct": 1,
"why": "Materials change shading, not shape. A neutral one gives a fair view."
},
{
"q": "What is BPR for?",
"answers": [
"Welding points",
"Rendered preview",
"UV packing"
],
"correct": 1,
"why": "Materials define display response; BPR renders a preview of the model."
}
],
"diagram": "zd-rendering"
},
{
"id": "t39",
"title": "ArrayMesh",
"group": "Advanced",
"path": "Tool > ArrayMesh",
"what": "Repeats a mesh with parametric transformations.",
"steps": [
"Enable ArrayMesh",
"Set repeats and offsets",
"Inspect or convert as required"
],
"settings": "Offsets, rotations and scale affect repetition.",
"use": "Repeat regularly spaced hardware or straps.",
"warning": "Do not assume procedural repeats are already ordinary editable geometry.",
"practice": "Create a short row of loops.",
"quiz": [
{
"q": "You want 20 evenly spaced webbing loops that stay easy to adjust. What fits?",
"answers": [
"Duplicate, 19 times",
"FiberMesh",
"ArrayMesh"
],
"correct": 2,
"why": "ArrayMesh keeps repeats parametric, so count and spacing stay editable."
},
{
"q": "What does ArrayMesh produce?",
"answers": [
"Painted masks",
"UV shells only",
"Repeated instances"
],
"correct": 2,
"why": "Repeats a mesh with parametric transformations."
}
],
"diagram": "zd-advanced"
},
{
"id": "t40",
"title": "NanoMesh",
"group": "Advanced",
"path": "Tool > NanoMesh",
"what": "Places instanced geometry on supporting polygons.",
"steps": [
"Prepare a suitable insert mesh",
"Use ZModeler NanoMesh placement",
"Adjust distribution"
],
"settings": "Placement depends on polygon layout and instance settings.",
"use": "Populate repeated details on structured surfaces.",
"warning": "Irregular topology can cause irregular placement.",
"practice": "Place small repeated details on a test strip.",
"quiz": [
{
"q": "Your NanoMesh rivets come out at uneven sizes. What is the usual cause?",
"answers": [
"The rivets have too many polygons",
"The polygons they sit on vary in size",
"The rivets are masked"
],
"correct": 1,
"why": "NanoMesh places instances on polygons, so uneven polygons give uneven results."
},
{
"q": "What guides placement?",
"answers": [
"Supporting polygons",
"Document background",
"Camera zoom"
],
"correct": 0,
"why": "Places instanced geometry on supporting polygons."
}
],
"diagram": "zd-advanced"
},
{
"id": "t41",
"title": "FiberMesh",
"group": "Advanced",
"path": "Tool > FiberMesh",
"what": "Generates fiber geometry from a surface region.",
"steps": [
"Mask a region",
"Preview FiberMesh",
"Adjust fiber settings and accept"
],
"settings": "Length, coverage and profile influence appearance.",
"use": "Create selected frayed fabric fibers for high-poly renders.",
"warning": "Dense fibers can be expensive and unsuitable for game meshes.",
"practice": "Generate a small frayed patch.",
"quiz": [
{
"q": "You added FiberMesh fuzz to a sweater for a game. What is the main concern?",
"answers": [
"It cannot be seen in BPR",
"It deletes the base mesh",
"Polygon cost at runtime"
],
"correct": 2,
"why": "Fibers are real geometry and add up fast. Games usually use hair cards or shaders."
},
{
"q": "What is FiberMesh designed to generate?",
"answers": [
"UV maps",
"Fibers",
"Boolean cuts"
],
"correct": 1,
"why": "Generates fiber geometry from a surface region."
}
],
"diagram": "zd-advanced"
},
{
"id": "t42",
"title": "Decimation Master",
"group": "Plugins",
"path": "ZPlugin > Decimation Master",
"what": "Reduces polygon count while attempting to preserve surface shape.",
"steps": [
"Duplicate source",
"Pre-process selected mesh",
"Set reduction and decimate"
],
"settings": "Percentage controls reduction; inspect detail and UV options.",
"use": "Prepare dense sculpt references for baking or transfer.",
"warning": "Decimation generally produces triangles, not clean deformable garment topology.",
"practice": "Compare silhouette before and after reduction.",
"quiz": [
{
"q": "You decimated a jacket from 5 million to 50 thousand triangles. What is it good for?",
"answers": [
"Baking, printing or static preview",
"Clean cloth deformation",
"Further subdivision"
],
"correct": 0,
"why": "Decimation keeps shape, not edge flow. Animated cloth still needs clean retopology."
},
{
"q": "Is decimation a substitute for clean quad retopology?",
"answers": [
"Yes",
"Only for clothing",
"No"
],
"correct": 2,
"why": "Reduces polygon count while attempting to preserve surface shape."
}
],
"diagram": "zd-plugins"
},
{
"id": "t43",
"title": "UV Master",
"group": "Plugins",
"path": "ZPlugin > UV Master",
"what": "Creates UV layouts with optional control painting.",
"steps": [
"Work on a clone where appropriate",
"Use control painting if needed",
"Unwrap and inspect"
],
"settings": "Seam attraction/protection and polygroups influence results.",
"use": "Quickly unwrap simple accessory sculpts.",
"warning": "Do not replace known production UVs without a reason.",
"practice": "Unwrap a simple buckle clone.",
"quiz": [
{
"q": "UV Master puts a seam across the front of a sleeve. What helps?",
"answers": [
"Raise the map size",
"Subdivide before unwrapping",
"Paint a Protect area on the front"
],
"correct": 2,
"why": "Control painting tells UV Master where to avoid seams and where to attract them."
},
{
"q": "What does UV Master create?",
"answers": [
"UV layouts",
"Stitch geometry",
"Subdivision levels"
],
"correct": 0,
"why": "Creates UV layouts with optional control painting."
}
],
"diagram": "zd-plugins"
},
{
"id": "t44",
"title": "Custom UI",
"group": "Interface",
"path": "Preferences > Config > Enable Customize",
"what": "Allows arranging frequently used interface controls.",
"steps": [
"Enable Customize",
"Move supported controls using the customization modifier",
"Disable Customize and Store Config"
],
"settings": "Save a UI configuration file for backup; hotkeys are separate.",
"use": "Keep geometry, masking and seam tools near your tablet workspace.",
"warning": "Do not assume every control is movable.",
"practice": "Create a small custom shelf of garment tools.",
"quiz": [
{
"q": "You arranged a custom shelf, but it is gone after a restart. What did you miss?",
"answers": [
"Store Config, or saving the UI file",
"Saving the project as ZPR",
"Turning on Edit mode"
],
"correct": 0,
"why": "Interface layout is saved separately from your model."
},
{
"q": "What should you save after customizing?",
"answers": [
"Only the document canvas",
"UI configuration",
"A render"
],
"correct": 1,
"why": "Allows arranging frequently used interface controls."
}
],
"diagram": "zd-interface"
},
{
"id": "t45",
"title": "Solo",
"group": "SubTools",
"path": "Tool > SubTool > Solo",
"what": "Temporarily displays only the active SubTool.",
"steps": [
"Select the garment panel",
"Enable Solo",
"Disable it to restore visibility."
],
"settings": "Solo does not delete or merge objects.",
"use": "Inspect a pocket without the jacket underneath.",
"warning": "Do not mistake temporary isolation for permanent hiding.",
"practice": {
"task": "Inspect a pocket with Solo.",
"steps": [
"Open a Tool with at least three SubTools",
"Select a pocket or small part",
"Turn Solo on, check the back and edges, then turn it off"
],
"check": [
"All SubTools come back",
"The SubTool count did not change"
]
},
"source": "https://help.maxon.net/zbr/en-us/Content/html/reference-guide/tool/polymesh/subtool/subtool.html",
"quiz": [
{
"q": "With Solo on, which statement is true?",
"answers": [
"Other SubTools are merged into the active one",
"Other SubTools still exist and return when Solo is off",
"Other SubTools must be appended again"
],
"correct": 1,
"why": "Solo only changes what you see. Use it to inspect one piece without touching the rest."
}
],
"diagram": "zd-subtools"
},
{
"id": "t46",
"title": "Rename",
"group": "SubTools",
"path": "Tool > SubTool > Rename",
"what": "Changes the active SubTool label.",
"steps": [
"Select the piece",
"Click Rename",
"Enter a descriptive name."
],
"settings": "Naming does not change mesh data.",
"use": "Name left and right cuff meshes before export.",
"warning": "Avoid duplicate names in downstream applications.",
"practice": {
"task": "Name a small garment ready for baking.",
"steps": [
"Pick a Tool with 4 or more parts",
"Rename each with piece, side and type, such as cuff_L_high",
"Read the list as if you had never seen the model"
],
"check": [
"No two names match",
"You can tell every part from its name alone"
]
},
"source": "https://help.maxon.net/zbr/en-us/Content/html/reference-guide/tool/polymesh/subtool/subtool.html",
"quiz": [
{
"q": "You send 12 SubTools to a baker that matches by name. Two are both called PM3D_Plane. What is the risk?",
"answers": [
"Parts match the wrong counterpart or overwrite each other",
"Their UVs get swapped inside ZBrush",
"Their polygroups merge"
],
"correct": 0,
"why": "Bakers and exporters rely on names. Unique names keep high and low parts paired."
}
],
"diagram": "zd-subtools"
},
{
"id": "t47",
"title": "Delete",
"group": "SubTools",
"path": "Tool > SubTool > Delete",
"what": "Removes the active SubTool.",
"steps": [
"Save a project copy",
"Select the unwanted piece",
"Click Delete."
],
"settings": "Del All affects the entire Tool, not just the active piece.",
"use": "Remove obsolete pocket prototypes.",
"warning": "Deletion can be destructive; confirm selection first.",
"practice": {
"task": "Practice deleting safely.",
"steps": [
"Save a copy of a project",
"Duplicate a SubTool and rename it DELETE_ME",
"Check the active SubTool's name, then press Delete"
],
"check": [
"Only DELETE_ME is gone",
"You have a saved copy from before"
]
},
"source": "https://help.maxon.net/zbr/en-us/Content/html/reference-guide/tool/polymesh/subtool/subtool.html",
"quiz": [
{
"q": "Which command removes every SubTool, not just the selected one?",
"answers": [
"Delete",
"Del All",
"Del Hidden"
],
"correct": 1,
"why": "Delete removes the active SubTool. Del All empties the Tool. Del Hidden removes hidden polygons."
}
],
"diagram": "zd-subtools"
},
{
"id": "t48",
"title": "New Folder",
"group": "SubTools",
"path": "Tool > SubTool > New Folder",
"what": "Organizes SubTools into a folder.",
"steps": [
"Select a piece",
"Create a folder",
"Organize related pieces."
],
"settings": "Folder actions may affect multiple contained meshes.",
"use": "Group all zipper parts together.",
"warning": "Check folder action scope before transforming or deleting.",
"practice": {
"task": "Organize a jacket Tool with folders.",
"steps": [
"Create folders named Shell, Hardware and Trim",
"Move each SubTool into the right one",
"Hide and show one folder"
],
"check": [
"Each folder toggles only its own parts",
"No mesh was merged"
]
},
"source": "https://help.maxon.net/zbr/en-us/Content/html/reference-guide/tool/polymesh/subtool/subtool.html",
"quiz": [
{
"q": "You press an action on a SubTool folder and several meshes move. Why?",
"answers": [
"The folder merged its contents",
"Symmetry was turned on",
"Folder actions apply to everything inside the folder"
],
"correct": 2,
"why": "A folder is an organizer, but its actions reach all its SubTools."
}
],
"diagram": "zd-subtools"
},
{
"id": "t49",
"title": "Merge Down",
"group": "SubTools",
"path": "Tool > SubTool > Merge > Merge Down",
"what": "Combines active mesh with the next SubTool.",
"steps": [
"Arrange the two meshes consecutively",
"Select upper mesh",
"Click Merge Down."
],
"settings": "Separate islands may remain disconnected.",
"use": "Consolidate buckle components.",
"warning": "Preserve original subdivision data in a backup.",
"practice": {
"task": "Merge two belt loops in the right order.",
"steps": [
"Duplicate a belt loop and move it aside",
"Place the two loops next to each other in the list",
"Select the upper one and press Merge Down"
],
"check": [
"One SubTool now holds both loops",
"Split To Parts can still separate them"
]
},
"source": "https://help.maxon.net/zbr/en-us/Content/html/reference-guide/tool/polymesh/subtool/subtool.html",
"quiz": [
{
"q": "You press Merge Down with the belt selected. Which SubTool joins it?",
"answers": [
"The one nearest to it in 3D space",
"The one directly below it in the list",
"Every visible SubTool"
],
"correct": 1,
"why": "Merge Down works on list order, so arrange the list first."
}
],
"diagram": "zd-subtools"
},
{
"id": "t50",
"title": "Merge Visible",
"group": "SubTools",
"path": "Tool > SubTool > Merge > Merge Visible",
"what": "Creates a new Tool from visible SubTools.",
"steps": [
"Hide unwanted pieces",
"Click Merge Visible",
"Select the new Tool."
],
"settings": "Visibility determines inclusion.",
"use": "Create a combined high-poly bake reference.",
"warning": "The new Tool is distinct from the source Tool.",
"practice": {
"task": "Make a combined copy of part of an outfit.",
"steps": [
"Hide everything except three parts",
"Press Merge Visible",
"Select the new Tool whose name starts with Merged_"
],
"check": [
"The new Tool holds only the three parts",
"The original Tool still has all its SubTools"
]
},
"source": "https://help.maxon.net/zbr/en-us/Content/html/reference-guide/tool/polymesh/subtool/subtool.html",
"quiz": [
{
"q": "After Merge Visible, where do you find the combined mesh?",
"answers": [
"In the first visible SubTool",
"At the bottom of the current SubTool list",
"In a new Tool in the Tool palette"
],
"correct": 2,
"why": "Merge Visible leaves the current Tool alone and builds a new one named Merged_ plus a SubTool name."
}
],
"diagram": "zd-subtools"
},
{
"id": "t51",
"title": "Groups Split",
"group": "SubTools",
"path": "Tool > SubTool > Split > Groups Split",
"what": "Separates existing polygroups into individual SubTools.",
"steps": [
"Inspect groups with PolyFrame",
"Click Groups Split",
"Review output."
],
"settings": "Each group becomes a separate mesh; shared edges may open.",
"use": "Separate cuffs from a shirt shell.",
"warning": "Do not split a garment intended to remain welded without a plan.",
"practice": {
"task": "Split a test mesh by polygroup.",
"steps": [
"Duplicate a mesh with 3 to 5 polygroups",
"Turn on PolyFrame and count the colors",
"Press Groups Split"
],
"check": [
"The number of new SubTools matches your count",
"Touching borders are now open edges"
]
},
"source": "https://help.maxon.net/zbr/en-us/Content/html/reference-guide/tool/polymesh/subtool/subtool.html",
"quiz": [
{
"q": "A jacket has 9 polygroups. How many SubTools will Groups Split create from it?",
"answers": [
"9",
"2",
"One for each connected shell"
],
"correct": 0,
"why": "It makes one SubTool per polygroup. Check PolyFrame first so you don't get dozens by accident."
}
],
"diagram": "zd-subtools"
},
{
"id": "t52",
"title": "Split Hidden",
"group": "SubTools",
"path": "Tool > SubTool > Split > Split Hidden",
"what": "Moves hidden geometry into a separate SubTool.",
"steps": [
"Hide the target polygons",
"Click Split Hidden",
"Inspect both pieces."
],
"settings": "Operates on polygon visibility within the active mesh.",
"use": "Separate an unwanted lining from a shell.",
"warning": "Check which side is hidden before executing.",
"practice": {
"task": "Separate a cuff using visibility.",
"steps": [
"Ctrl+Shift-select so the cuff is hidden",
"Press Split Hidden",
"Solo each result"
],
"check": [
"Together the two parts equal the original",
"Neither part is missing polygons"
]
},
"source": "https://help.maxon.net/zbr/en-us/Content/html/reference-guide/tool/polymesh/subtool/subtool.html",
"quiz": [
{
"q": "You hide a pocket, then press Split Hidden. What do you get?",
"answers": [
"One SubTool with the pocket deleted",
"One new SubTool per polygroup",
"Two SubTools: the pocket, and everything else"
],
"correct": 2,
"why": "Split Hidden separates by visibility and keeps both sides. Del Hidden would delete the hidden part."
}
],
"diagram": "zd-subtools"
},
{
"id": "t53",
"title": "Split Masked Points",
"group": "SubTools",
"path": "Tool > SubTool > Split > Split Masked Points",
"what": "Separates masked mesh regions.",
"steps": [
"Mask the intended area",
"Execute Split Masked Points",
"Inspect boundaries."
],
"settings": "Mask placement determines the separation.",
"use": "Separate a pocket flap from a test mesh.",
"warning": "Boundary topology may need repair.",
"practice": {
"task": "Split a patch out with a clean mask.",
"steps": [
"Mask a square patch on a dense plane",
"Press Sharpen Mask a few times",
"Split Masked Points, then inspect the edge in PolyFrame"
],
"check": [
"The border follows the mask",
"The stair-steps match the mesh density"
]
},
"source": "https://help.maxon.net/zbr/en-us/Content/html/reference-guide/tool/polymesh/subtool/subtool.html",
"quiz": [
{
"q": "Your mask has a soft, blurred edge. What is the risk when you use Split Masked Points?",
"answers": [
"The cut lands somewhere you did not expect",
"The mask turns into polypaint",
"The split follows polygroups instead"
],
"correct": 0,
"why": "A split needs a clear yes or no for each point. Sharpen the mask so the border is predictable."
}
],
"diagram": "zd-subtools"
},
{
"id": "t54",
"title": "Split To Parts",
"group": "SubTools",
"path": "Tool > SubTool > Split > Split To Parts",
"what": "Separates disconnected mesh islands.",
"steps": [
"Select combined mesh",
"Run Split To Parts",
"Inspect list."
],
"settings": "Connectivity, not visual proximity, determines parts.",
"use": "Separate loose hardware meshes.",
"warning": "A welded mesh will not split into arbitrary panels.",
"practice": {
"task": "Break up a merged hardware set.",
"steps": [
"Append three simple shapes and merge them",
"Press Split To Parts",
"Count the results"
],
"check": [
"You get three SubTools",
"Overlapping shapes still separate"
]
},
"source": "https://help.maxon.net/zbr/en-us/Content/html/reference-guide/tool/polymesh/subtool/subtool.html",
"quiz": [
{
"q": "Two buttons overlap on screen but are not connected. What does Split To Parts do?",
"answers": [
"Keeps them together because they overlap",
"Puts each button in its own SubTool",
"Fuses them, then splits by material"
],
"correct": 1,
"why": "It looks at connected shells. Overlap does not connect them."
}
],
"diagram": "zd-subtools"
},
{
"id": "t55",
"title": "Extract Thickness",
"group": "SubTools",
"path": "Tool > SubTool > Extract > Extract Thickness",
"what": "Controls thickness of the extracted shell.",
"steps": [
"Mask a patch",
"Adjust Thick",
"Preview",
"Accept when suitable."
],
"settings": "Thickness is relative to mesh scale; Double changes direction behavior.",
"use": "Create a reinforcement patch.",
"warning": "Preview at garment scale to avoid intersections.",
"practice": {
"task": "Compare Extract thickness for cloth and leather.",
"steps": [
"Mask the same patch on a sleeve twice",
"Extract once at about 0.01 and once at about 0.03",
"Accept both and compare the edges from the side"
],
"check": [
"The thin one reads as cloth, the thick one as leather",
"Neither cuts through the sleeve"
]
},
"source": "https://help.maxon.net/zbr/en-us/Content/html/reference-guide/tool/polymesh/subtool/subtool.html",
"quiz": [
{
"q": "You extract a cloth patch with Double on. What does it change?",
"answers": [
"The patch grows both inward and outward from the surface",
"The patch gets twice the polygons",
"The patch is mirrored to the other side"
],
"correct": 0,
"why": "Double builds in both directions and ignores the sign of Thick. Watch for the inner side cutting into the body."
}
],
"diagram": "zd-subtools"
},
{
"id": "t56",
"title": "Divide",
"group": "Geometry",
"path": "Tool > Geometry > Divide",
"what": "Adds a subdivision level by splitting faces.",
"steps": [
"Start with clean base topology",
"Click Divide",
"Inspect smoothed silhouette."
],
"settings": "Smt controls smoothing during division.",
"use": "Increase density for fabric folds.",
"warning": "Do not divide a defective base expecting repairs.",
"practice": {
"task": "See what Divide does to good and bad topology.",
"steps": [
"Make one clean pocket and one with a deliberate pinch",
"Divide both three times",
"Compare the corners in PolyFrame"
],
"check": [
"You can point to the pinch at every level",
"Each division multiplies the faces by four"
]
},
"source": "https://help.maxon.net/zbr/en-us/Content/html/reference-guide/tool/polymesh/geometry/geometry.html",
"quiz": [
{
"q": "You divide a mesh that has a pinched, messy corner. What happens to the corner?",
"answers": [
"It relaxes into even quads",
"It is still pinched, now with more polygons",
"It is welded closed"
],
"correct": 1,
"why": "Divide splits existing faces. Fix the topology at the base before you add density."
}
],
"diagram": "zd-geometry"
},
{
"id": "t57",
"title": "SDiv",
"group": "Geometry",
"path": "Tool > Geometry > SDiv",
"what": "Selects an existing subdivision level.",
"steps": [
"Move SDiv slider down to edit broad shapes",
"Move up for detail."
],
"settings": "Available range depends on stored levels.",
"use": "Check low-poly shape while retaining sculpt detail.",
"warning": "Moving levels is not the same as deleting them.",
"practice": {
"task": "Move through subdivision levels.",
"steps": [
"Divide a patch to level 5 and add a seam at the top",
"Drop to level 2 and widen the shape",
"Return to level 5"
],
"check": [
"The seam is still there",
"The wider shape carried up"
]
},
"source": "https://help.maxon.net/zbr/en-us/Content/html/reference-guide/tool/polymesh/geometry/geometry.html",
"quiz": [
{
"q": "The SDiv slider is at 1 and the mesh looks low-poly. Where is your sculpted detail?",
"answers": [
"Deleted when you moved the slider",
"Saved in a morph target",
"Stored in the higher levels"
],
"correct": 2,
"why": "SDiv only chooses which level you see and edit."
}
],
"diagram": "zd-geometry"
},
{
"id": "t58",
"title": "Del Lower",
"group": "Geometry",
"path": "Tool > Geometry > Del Lower",
"what": "Deletes levels below the current subdivision level.",
"steps": [
"Choose the intended new base level",
"Save a copy",
"Click Del Lower."
],
"settings": "Current level becomes the lowest retained level.",
"use": "Discard an unusably coarse base after deliberate review.",
"warning": "May remove the game-ready base permanently.",
"practice": {
"task": "Test Del Lower on a copy.",
"steps": [
"Duplicate a mesh with 5 levels",
"Go to level 3 and note its polygon count",
"Press Del Lower"
],
"check": [
"The lowest level has the count you noted",
"The untouched original still has 5 levels"
]
},
"source": "https://help.maxon.net/zbr/en-us/Content/html/reference-guide/tool/polymesh/geometry/geometry.html",
"quiz": [
{
"q": "You are on level 3 of 6 and press Del Lower. What is level 1 now?",
"answers": [
"The original base mesh",
"What used to be level 3",
"What used to be level 6"
],
"correct": 1,
"why": "Levels below the current one are removed, so level 3 becomes the base. Your game-ready base may be gone."
}
],
"diagram": "zd-geometry"
},
{
"id": "t59",
"title": "Del Higher",
"group": "Geometry",
"path": "Tool > Geometry > Del Higher",
"what": "Deletes subdivision levels above the current level.",
"steps": [
"Select the highest level to retain",
"Save",
"Click Del Higher."
],
"settings": "All higher sculpt detail is removed.",
"use": "Reduce a test mesh before topology edits.",
"warning": "Keep the original high-poly reference.",
"practice": {
"task": "Reset detail on a duplicate.",
"steps": [
"Duplicate a detailed mesh",
"Go to a level where the broad form still looks good",
"Press Del Higher, then Divide again"
],
"check": [
"The fine detail is gone but the form remains",
"Your original keeps its detail"
]
},
"source": "https://help.maxon.net/zbr/en-us/Content/html/reference-guide/tool/polymesh/geometry/geometry.html",
"quiz": [
{
"q": "Why might you use Del Higher on purpose?",
"answers": [
"To make a lighter base mesh from the top level",
"To keep detail while lowering polygons",
"To drop bad high-level detail and re-sculpt from a clean lower level"
],
"correct": 2,
"why": "Del Higher throws away everything above the current level, detail included."
}
],
"diagram": "zd-geometry"
},
{
"id": "t60",
"title": "Smt",
"group": "Geometry",
"path": "Tool > Geometry > Smt",
"what": "Controls smoothing when creating a subdivision level.",
"steps": [
"Compare Divide with Smt on and off on duplicates."
],
"settings": "Off preserves the faceted base shape more closely.",
"use": "Subdivide a flat sewing pattern without rounding its outline excessively.",
"warning": "Smt off does not automatically fix bad topology.",
"practice": {
"task": "Compare Smt on and off.",
"steps": [
"Duplicate a low-poly buckle",
"Divide one copy with Smt on and one with it off",
"Overlay the outlines"
],
"check": [
"The Smt copy rounds and shrinks at corners",
"The other keeps its exact outline"
]
},
"source": "https://help.maxon.net/zbr/en-us/Content/html/reference-guide/tool/polymesh/geometry/geometry.html",
"quiz": [
{
"q": "You divide with Smt off. What do you see?",
"answers": [
"More polygons, but the same faceted shape",
"Rounder edges and a slightly smaller mesh",
"The same polygons with softer shading"
],
"correct": 0,
"why": "Without smoothing, faces are split in place. That holds hard corners and straight edges."
}
],
"diagram": "zd-geometry"
},
{
"id": "t61",
"title": "Target Polygons Count",
"group": "Geometry",
"path": "Tool > Geometry > ZRemesher > Target Polygons Count",
"what": "Sets an approximate desired output polygon count.",
"steps": [
"Choose a target",
"Run ZRemesher",
"Inspect actual count and flow."
],
"settings": "Target is approximate, not an exact budget.",
"use": "Remesh flat pattern panels before Maya cleanup.",
"warning": "Do not sacrifice seam correspondence to hit a number.",
"practice": {
"task": "Learn how close the target really gets.",
"steps": [
"Duplicate a sleeve twice",
"ZRemesh both to the same target, one with Adaptive Density on and one with it off",
"Write down both counts"
],
"check": [
"You have two numbers to compare",
"You can say which one has better flow at the folds"
]
},
"source": "https://help.maxon.net/zbr/en-us/Content/html/reference-guide/tool/polymesh/geometry/zremesher/zremesher.html",
"quiz": [
{
"q": "You asked ZRemesher for a target count and got clearly more. Which setting is the likely reason?",
"answers": [
"Keep Creases doubles the count",
"PolyFrame counts triangles",
"Adaptive Density lets surface detail take priority over the count"
],
"correct": 2,
"why": "Adaptive Density is on by default and spends extra polygons where curvature needs them. Turn it off to land closer."
}
],
"diagram": "zd-geometry"
},
{
"id": "t62",
"title": "Half / Same / Double",
"group": "Geometry",
"path": "Tool > Geometry > ZRemesher > Half / Same / Double",
"what": "Chooses relative density for remeshing.",
"steps": [
"Choose relative mode",
"Run ZRemesher",
"Compare result."
],
"settings": "These modes target density relative to the source mesh.",
"use": "Quickly compare candidate garment topologies.",
"warning": "Results are not guaranteed exact ratios.",
"practice": {
"task": "Compare Half and Same.",
"steps": [
"Note a sleeve's polygon count",
"Run Half on one copy and Same on another",
"Compare counts and silhouette"
],
"check": [
"Half lands roughly at half",
"You can see where Half lost shape"
]
},
"source": "https://help.maxon.net/zbr/en-us/Content/html/reference-guide/tool/polymesh/geometry/zremesher/zremesher.html",
"quiz": [
{
"q": "With Same pressed, ZRemesher returns a slightly different count than before. Why?",
"answers": [
"Same sets the target to the current count, and a target is not exact",
"Same copies the old topology",
"Same always halves triangles first"
],
"correct": 0,
"why": "Half, Same and Double are shortcuts for 0.5, 1 and 2 times the current count, used as the target."
}
],
"diagram": "zd-geometry"
},
{
"id": "t63",
"title": "Adaptive Size",
"group": "Geometry",
"path": "Tool > Geometry > ZRemesher > Adaptive Size",
"what": "Influences variation in polygon size.",
"steps": [
"Try lower values for uniform panels",
"Compare a higher value on complex shapes."
],
"settings": "Higher adaptation can produce more variable polygon sizes.",
"use": "Balance even cloth topology with curved detail.",
"warning": "Inspect narrow regions for irregular quads.",
"practice": {
"task": "See Adaptive Size on two shapes.",
"steps": [
"Take a flat panel and a wrinkled sleeve",
"ZRemesh each at a low and a high Adaptive Size",
"Compare quad shapes in PolyFrame"
],
"check": [
"The flat panel looks best at the low value",
"You can explain the difference on the sleeve"
]
},
"source": "https://help.maxon.net/zbr/en-us/Content/html/reference-guide/tool/polymesh/geometry/zremesher/zremesher.html",
"quiz": [
{
"q": "You want even, square quads on a flat pattern panel. What do you do with Adaptive Size?",
"answers": [
"Raise it",
"Lower it",
"Leave it, since it has no effect on flat panels"
],
"correct": 1,
"why": "Higher values let polygon size and shape vary with curvature. Lower values keep them more even."
}
],
"diagram": "zd-geometry"
},
{
"id": "t64",
"title": "Keep Groups",
"group": "Geometry",
"path": "Tool > Geometry > ZRemesher > Keep Groups",
"what": "Attempts to preserve polygroup boundaries in new topology.",
"steps": [
"Assign meaningful groups",
"Enable Keep Groups",
"Remesh."
],
"settings": "Boundary preservation does not guarantee original vertex correspondence.",
"use": "Maintain panel layout on a garment.",
"warning": "Matching seam vertex counts may still require Maya cleanup.",
"practice": {
"task": "Compare Keep Groups with Freeze Groups.",
"steps": [
"Give a panel two polygroups",
"ZRemesh one copy with Keep Groups and one with Freeze Groups",
"Count points along the shared border"
],
"check": [
"Freeze Groups kept the original count",
"Keep Groups has smoother flow near the border"
]
},
"source": "https://help.maxon.net/zbr/en-us/Content/html/reference-guide/tool/polymesh/geometry/zremesher/zremesher.html",
"quiz": [
{
"q": "Keep Groups is on. What can still change along a polygroup border?",
"answers": [
"The number and position of its points",
"Which group each side belongs to",
"The border's overall shape, completely"
],
"correct": 0,
"why": "Keep Groups holds the border's shape but rebuilds its points. Freeze Groups keeps the border itself."
}
],
"diagram": "zd-geometry"
},
{
"id": "t65",
"title": "Freeze Border",
"group": "Geometry",
"path": "Tool > Geometry > ZRemesher > Freeze Border",
"what": "Preserves open border topology during remeshing where supported.",
"steps": [
"Isolate a panel",
"Enable Freeze Border",
"Remesh",
"Inspect border."
],
"settings": "Existing border constraints limit the solver.",
"use": "Protect a flat pattern outline.",
"warning": "A poor source border can constrain output quality.",
"practice": {
"task": "Remesh a panel without breaking its seam.",
"steps": [
"Isolate a sleeve panel with a clean open edge",
"Count the edge points",
"ZRemesh with Freeze Border on and count again"
],
"check": [
"The edge count is unchanged",
"The inside has new topology"
]
},
"source": "https://help.maxon.net/zbr/en-us/Content/html/reference-guide/tool/polymesh/geometry/zremesher/zremesher.html",
"quiz": [
{
"q": "When is Freeze Border the right choice?",
"answers": [
"When you need the exact target count",
"When a panel's open edge must still match its neighbor's points",
"When the border is jagged and needs repair"
],
"correct": 1,
"why": "Freeze Border keeps border points where they are. It also keeps a bad border bad."
}
],
"diagram": "zd-geometry"
},
{
"id": "t66",
"title": "Keep Creases",
"group": "Geometry",
"path": "Tool > Geometry > ZRemesher > Keep Creases",
"what": "Uses existing creases to guide retopology.",
"steps": [
"Crease intended edges",
"Enable Keep Creases",
"Remesh."
],
"settings": "Requires meaningful crease tags.",
"use": "Preserve sharp reinforcement corners.",
"warning": "Do not crease every internal edge unnecessarily.",
"practice": {
"task": "Hold a hard edge through a remesh.",
"steps": [
"Crease the long edges of a strap",
"ZRemesh with Keep Creases on",
"Repeat on an uncreased copy"
],
"check": [
"The first copy has an edge loop on the strap edge",
"The second copy rounds or drifts there"
]
},
"source": "https://help.maxon.net/zbr/en-us/Content/html/reference-guide/tool/polymesh/geometry/zremesher/zremesher.html",
"quiz": [
{
"q": "You enable Keep Creases but the output ignores your strap edge. What is most likely?",
"answers": [
"The strap has two polygroups",
"The target count is even",
"The strap edge was never creased"
],
"correct": 2,
"why": "Keep Creases follows existing crease tags. No tag, no guide."
}
],
"diagram": "zd-geometry"
},
{
"id": "t67",
"title": "Detect Edges",
"group": "Geometry",
"path": "Tool > Geometry > ZRemesher > Detect Edges",
"what": "Attempts to identify sharp surface transitions for retopology.",
"steps": [
"Enable on a hard-edged test mesh",
"Remesh",
"Compare flow."
],
"settings": "Results depend on geometry and algorithm version.",
"use": "Retopologize buckle shells.",
"warning": "Soft fabric wrinkles may not benefit.",
"practice": {
"task": "Retopologize a hard-surface part.",
"steps": [
"Make a simple buckle with Make Boolean Mesh",
"ZRemesh copies with Detect Edges off and on",
"Compare the corners"
],
"check": [
"Edges follow the corners when it is on",
"Flat faces stay flat"
]
},
"source": "https://help.maxon.net/zbr/en-us/Content/html/reference-guide/tool/polymesh/geometry/zremesher/zremesher.html",
"quiz": [
{
"q": "Which mesh gains most from Detect Edges?",
"answers": [
"A soft wrinkled scarf",
"A Live Boolean buckle",
"A smooth sphere"
],
"correct": 1,
"why": "It looks for hard edges, which boolean and CAD-style shapes have in plenty."
}
],
"diagram": "zd-geometry"
},
{
"id": "t68",
"title": "Curve Strength",
"group": "Geometry",
"path": "Tool > Geometry > ZRemesher > Curve Strength",
"what": "Controls influence of ZRemesher guide curves.",
"steps": [
"Draw guides with ZRemesher Guides brush",
"Adjust strength",
"Remesh."
],
"settings": "Guide influence is not an exact edge placement constraint.",
"use": "Encourage lengthwise flow on trouser legs.",
"warning": "Too many crossing guides can produce poor flow.",
"practice": {
"task": "Guide loops around a sleeve.",
"steps": [
"Draw three rings around a sleeve with the ZRemesher Guides brush",
"ZRemesh at a low and a high Curve Strength",
"Compare the loops"
],
"check": [
"Loops run around the arm",
"You can say which strength gave cleaner flow"
]
},
"source": "https://help.maxon.net/zbr/en-us/Content/html/reference-guide/tool/polymesh/geometry/zremesher/zremesher.html",
"quiz": [
{
"q": "You raise Curve Strength to the maximum with many crossing guides. What is the likely result?",
"answers": [
"A perfect match to every curve",
"A lower polygon count",
"Tangled flow, because guides compete"
],
"correct": 2,
"why": "Strong guides need to be few and clear. Reduce the curves before raising the strength."
}
],
"diagram": "zd-geometry"
},
{
"id": "t69",
"title": "Crease PG",
"group": "Geometry",
"path": "Tool > Geometry > Crease > Crease PG",
"what": "Tags polygroup boundaries as creased edges.",
"steps": [
"Assign groups",
"Click Crease PG",
"Preview subdivision."
],
"settings": "Creases preserve sharpness without adding base polygons.",
"use": "Keep pocket panel edges crisp.",
"warning": "Internal group boundaries will also be affected.",
"practice": {
"task": "Crease a pocket by groups.",
"steps": [
"Give the pocket face and its rim separate groups",
"Press Crease PG",
"Preview with Dynamic Subdiv"
],
"check": [
"The rim stays crisp",
"There is no crease you did not plan"
]
},
"source": "https://help.maxon.net/zbr/en-us/Content/html/reference-guide/tool/polymesh/geometry/geometry.html",
"quiz": [
{
"q": "You press Crease PG on a pocket with an extra group in the middle. What surprise might you see?",
"answers": [
"A sharp line across the middle of the pocket",
"The middle group is deleted",
"Only the outer border is creased"
],
"correct": 0,
"why": "It creases every polygroup border, including ones you made only for selection."
}
],
"diagram": "zd-geometry"
},
{
"id": "t70",
"title": "UnCrease All",
"group": "Geometry",
"path": "Tool > Geometry > Crease > UnCrease All",
"what": "Removes all crease tags on the active mesh.",
"steps": [
"Select mesh",
"Remove creases",
"Preview smoothing."
],
"settings": "Does not remove supporting geometry loops.",
"use": "Restore soft garment edges.",
"warning": "Hard edges may round unexpectedly.",
"practice": {
"task": "Tell creases and support loops apart.",
"steps": [
"Crease one edge of a cube and add a tight edge loop beside another",
"Preview smoothing",
"Press UnCrease All and preview again"
],
"check": [
"The creased edge rounds off",
"The looped edge still holds"
]
},
"source": "https://help.maxon.net/zbr/en-us/Content/html/reference-guide/tool/polymesh/geometry/geometry.html",
"quiz": [
{
"q": "After UnCrease All, one buckle edge is still fairly sharp. Why?",
"answers": [
"One crease tag is always kept",
"The edge belongs to a polygroup",
"Support loops beside the edge are holding it"
],
"correct": 2,
"why": "Creases are only tags. Close edge loops also hold a shape when you subdivide."
}
],
"diagram": "zd-geometry"
},
{
"id": "t71",
"title": "CreaseLvl",
"group": "Geometry",
"path": "Tool > Geometry > Crease > CreaseLvl",
"what": "Controls how long crease influence persists during subdivision.",
"steps": [
"Set crease level",
"Preview multiple subdivisions."
],
"settings": "Lower levels allow later smoothing; high levels retain sharpness longer.",
"use": "Create a slightly softened fabric edge.",
"warning": "Inspect the highest intended subdivision level.",
"practice": {
"task": "Make a softened hard edge.",
"steps": [
"Crease a strap edge and set CreaseLvl to 2",
"Divide to level 5",
"Compare with a copy at a high CreaseLvl"
],
"check": [
"The first edge has a small, even bevel",
"The second is razor sharp"
]
},
"source": "https://help.maxon.net/zbr/en-us/Content/html/reference-guide/tool/polymesh/geometry/geometry.html",
"quiz": [
{
"q": "You want an edge that is crisp close up but slightly rounded when finished. What is a good approach?",
"answers": [
"A low CreaseLvl, then divide past it",
"The highest CreaseLvl",
"No crease and one division"
],
"correct": 0,
"why": "Up to CreaseLvl the edge stays sharp. Divisions after that soften it into a small bevel."
}
],
"diagram": "zd-geometry"
},
{
"id": "t72",
"title": "Panel Loops Thickness",
"group": "Geometry",
"path": "Tool > Geometry > EdgeLoop > Panel Loops Thickness",
"what": "Sets thickness of generated panels.",
"steps": [
"Use a single-sided test panel",
"Adjust Thickness",
"Execute Panel Loops."
],
"settings": "Relative to mesh scale; evaluate visually and against target dimensions.",
"use": "Create cloth shell thickness.",
"warning": "Double-sided input can create unwanted overlapping surfaces.",
"practice": {
"task": "Set a believable cloth thickness.",
"steps": [
"Duplicate a single-sided pocket panel",
"Run Panel Loops at three thickness values",
"View each edge side-on"
],
"check": [
"One reads as cloth and you know which value",
"The front and back do not cross"
]
},
"source": "https://help.maxon.net/zbr/en-us/Content/html/reference-guide/tool/polymesh/geometry/geometry.html",
"quiz": [
{
"q": "Panel Loops thickness looks right on one model and huge on another. Why?",
"answers": [
"The second model has more polygroups",
"The value is relative to the model's size",
"Polish changes thickness"
],
"correct": 1,
"why": "Scale-dependent sliders behave differently on differently sized models. Check a side view, not the number."
}
],
"diagram": "zd-geometry"
},
{
"id": "t73",
"title": "Panel Loops Loops",
"group": "Geometry",
"path": "Tool > Geometry > EdgeLoop > Panel Loops Loops",
"what": "Controls additional loops used to form panel edges.",
"steps": [
"Test low loop count",
"Increase for more complex bevel profiles."
],
"settings": "More loops increase base polygon count.",
"use": "Build a rounded pocket edge.",
"warning": "Excess loops make low-poly optimization harder.",
"practice": {
"task": "See what each loop costs.",
"steps": [
"Run Panel Loops on copies with Loops at 1, 2 and 4",
"Write down the polygon counts",
"Compare the edge profile"
],
"check": [
"You can say how many polygons each loop adds",
"You can pick the lowest count that still looks right"
]
},
"source": "https://help.maxon.net/zbr/en-us/Content/html/reference-guide/tool/polymesh/geometry/geometry.html",
"quiz": [
{
"q": "Your low-poly pocket is over budget after Panel Loops. Which slider is the first to lower?",
"answers": [
"Loops",
"Elevation",
"Polish"
],
"correct": 0,
"why": "Each extra loop adds a full ring of quads around every panel."
}
],
"diagram": "zd-geometry"
},
{
"id": "t74",
"title": "Panel Loops Bevel",
"group": "Geometry",
"path": "Tool > Geometry > EdgeLoop > Panel Loops Bevel",
"what": "Controls the beveled transition at a panel edge.",
"steps": [
"Adjust Bevel",
"Inspect a cross section after execution."
],
"settings": "Bevel works with thickness and profile.",
"use": "Soften a folded fabric edge.",
"warning": "Large bevels can intersect narrow panels.",
"practice": {
"task": "Bevel narrow and wide parts.",
"steps": [
"Take one wide pocket and one thin strap",
"Use the same Bevel on both",
"Lower it on the strap until the overlap is gone"
],
"check": [
"Both edges are clean",
"The strap needed the smaller value"
]
},
"source": "https://help.maxon.net/zbr/en-us/Content/html/reference-guide/tool/polymesh/geometry/geometry.html",
"quiz": [
{
"q": "A narrow strap gets a messy overlapping edge after Panel Loops. What do you try first?",
"answers": [
"Raise Loops",
"Lower Bevel",
"Raise Thickness"
],
"correct": 1,
"why": "A bevel wider than the strap can hold folds over itself."
}
],
"diagram": "zd-geometry"
},
{
"id": "t75",
"title": "Panel Loops Elevation",
"group": "Geometry",
"path": "Tool > Geometry > EdgeLoop > Panel Loops Elevation",
"what": "Offsets the panel relative to the original surface.",
"steps": [
"Compare negative, neutral and positive settings on duplicates."
],
"settings": "Changes where thickness is positioned relative to source.",
"use": "Keep the visible garment surface close to the simulated reference.",
"warning": "Check clearance against underlying clothing.",
"practice": {
"task": "Place a pocket on a shell.",
"steps": [
"Extract or duplicate a pocket panel that lies on the shell",
"Run Panel Loops at negative, zero and positive Elevation",
"Look at a side view"
],
"check": [
"The positive copy sits on the shell",
"You can see where the negative copy sinks in"
]
},
"source": "https://help.maxon.net/zbr/en-us/Content/html/reference-guide/tool/polymesh/geometry/geometry.html",
"quiz": [
{
"q": "You want the pocket to sit on top of the shell, not sink into it. What do you do with Elevation?",
"answers": [
"Use a negative value",
"Set it to zero and raise Polish",
"Use a positive value"
],
"correct": 2,
"why": "Positive raises the panel above the original surface. Negative pushes it below."
}
],
"diagram": "zd-geometry"
},
{
"id": "t76",
"title": "Panel Loops Polish",
"group": "Geometry",
"path": "Tool > Geometry > EdgeLoop > Panel Loops Polish",
"what": "Smooths panel shape and boundaries during generation.",
"steps": [
"Start low",
"Compare silhouette before and after."
],
"settings": "Higher polishing can alter pattern corners.",
"use": "Clean minor irregularities on pocket borders.",
"warning": "Excess polish can shrink or distort seam boundaries.",
"practice": {
"task": "Protect a collar point.",
"steps": [
"Run Panel Loops on a collar at low and high Polish",
"Overlay both on the original",
"Find the lowest value with a clean edge"
],
"check": [
"Collar points still match the pattern",
"The edge has no jagged steps"
]
},
"source": "https://help.maxon.net/zbr/en-us/Content/html/reference-guide/tool/polymesh/geometry/geometry.html",
"quiz": [
{
"q": "After Panel Loops, the sharp points of a collar have become round. Which slider did that?",
"answers": [
"Append",
"Polish",
"Elevation"
],
"correct": 1,
"why": "Polish smooths borders as the panel is built, and that softens pattern corners."
}
],
"diagram": "zd-geometry"
},
{
"id": "t77",
"title": "Panel Loops Append",
"group": "Geometry",
"path": "Tool > Geometry > EdgeLoop > Panel Loops Append",
"what": "Retains the original surface while adding generated panel geometry.",
"steps": [
"Enable Append",
"Generate",
"Inspect separate islands."
],
"settings": "Original geometry remains present.",
"use": "Create an overlay reinforcement on a source panel.",
"warning": "Do not accidentally export overlapping duplicate surfaces.",
"practice": {
"task": "Use Append and clean up after it.",
"steps": [
"Run Panel Loops with Append on",
"Turn on PolyFrame and find the original surface",
"Hide it, then Del Hidden"
],
"check": [
"Only the thick panel remains",
"No faces overlap"
]
},
"source": "https://help.maxon.net/zbr/en-us/Content/html/reference-guide/tool/polymesh/geometry/geometry.html",
"quiz": [
{
"q": "You ran Panel Loops with Append on, and the export has two overlapping surfaces. Why?",
"answers": [
"Append duplicates the SubTool",
"Append welds the panel to the shell twice",
"Append keeps the original surface as well as the new panel"
],
"correct": 2,
"why": "It adds the panel as an extra piece. Remove the original if you only want the panel."
}
],
"diagram": "zd-geometry"
},
{
"id": "t78",
"title": "Panel Loops Double",
"group": "Geometry",
"path": "Tool > Geometry > EdgeLoop > Panel Loops Double",
"what": "Controls whether generated panels include both sides.",
"steps": [
"Compare enabled and disabled on a plane."
],
"settings": "Changes shell construction; inspect cross section.",
"use": "Choose between a closed shell and a simpler surface workflow.",
"warning": "Do not assume input thickness is removed.",
"practice": {
"task": "Compare Double on and off.",
"steps": [
"Run Panel Loops on two copies of a plane, one with Double on and one off",
"Rotate to see the back",
"Turn off Display Properties > Double while you look"
],
"check": [
"You can see a real back face on only one copy",
"You know which one suits a closed pocket"
]
},
"source": "https://help.maxon.net/zbr/en-us/Content/html/reference-guide/tool/polymesh/geometry/geometry.html",
"quiz": [
{
"q": "You turn Double off in Panel Loops. What do you get?",
"answers": [
"A beveled section on the surface, with no back side",
"A panel twice as thick",
"A mirrored panel"
],
"correct": 0,
"why": "Double creates both a front and a back. Without it you keep a single surface with shaped edges."
}
],
"diagram": "zd-geometry"
},
{
"id": "t79",
"title": "Close Holes",
"group": "Geometry",
"path": "Tool > Geometry > Modify Topology > Close Holes",
"what": "Fills open mesh boundaries.",
"steps": [
"Inspect open edges",
"Execute Close Holes",
"Examine caps."
],
"settings": "New cap topology may not suit deformation.",
"use": "Close a solid buckle prototype.",
"warning": "Do not close intentional garment openings.",
"practice": {
"task": "Cap one hole without closing the sleeves.",
"steps": [
"Duplicate a tube with both ends open, with no subdivision levels",
"Press Close Holes and look at the caps",
"Undo, then hide polygons to control what gets capped"
],
"check": [
"You saw both ends close",
"You know why this is risky on a finished shirt"
]
},
"source": "https://help.maxon.net/zbr/en-us/Content/html/reference-guide/tool/polymesh/geometry/geometry.html",
"quiz": [
{
"q": "Close Holes is not available or does nothing on your garment. What should you check?",
"answers": [
"Whether the mesh has UVs",
"Whether symmetry is on",
"Whether the mesh still has subdivision levels"
],
"correct": 2,
"why": "Close Holes needs a mesh without subdivision levels. It closes every opening, including sleeves and neck."
}
],
"diagram": "zd-geometry"
},
{
"id": "t80",
"title": "Del Hidden",
"group": "Geometry",
"path": "Tool > Geometry > Modify Topology > Del Hidden",
"what": "Permanently removes hidden polygons.",
"steps": [
"Hide unwanted faces",
"Save backup",
"Click Del Hidden."
],
"settings": "Topology changes may require removing subdivision levels.",
"use": "Remove an unnecessary inner lining.",
"warning": "Hidden geometry is deleted, not merely concealed.",
"practice": {
"task": "Remove unseen geometry.",
"steps": [
"Duplicate a pocket that has a hidden back face",
"Isolate the front, then Del Hidden",
"Compare polygon counts"
],
"check": [
"The count dropped",
"Showing all polygons brings nothing back"
]
},
"source": "https://help.maxon.net/zbr/en-us/Content/html/reference-guide/tool/polymesh/geometry/geometry.html",
"quiz": [
{
"q": "What is the difference between hiding polygons and Del Hidden?",
"answers": [
"Hiding can be reversed any time, while Del Hidden removes the polygons",
"Hiding affects export only",
"Del Hidden also removes the visible part's UVs"
],
"correct": 0,
"why": "Hidden polygons are still in the mesh until you delete them."
}
],
"diagram": "zd-geometry"
},
{
"id": "t81",
"title": "Unweld Group Border",
"group": "Geometry",
"path": "Tool > Geometry > Modify Topology > Unweld Group Border",
"what": "Disconnects vertices along polygroup boundaries.",
"steps": [
"Assign groups",
"Execute",
"Inspect resulting islands."
],
"settings": "Groups become physically separated at shared borders.",
"use": "Prepare independent sewing panels.",
"warning": "Will break welded seams if applied indiscriminately.",
"practice": {
"task": "Open and close a seam.",
"steps": [
"Give a sleeve two polygroups along its seam",
"Press Unweld Group Border and move one group",
"Undo the move and press it again"
],
"check": [
"The seam opened when you moved it",
"It is joined again at the end"
]
},
"source": "https://help.maxon.net/zbr/en-us/Content/html/reference-guide/tool/polymesh/geometry/geometry.html",
"quiz": [
{
"q": "Why might Unweld Group Border cause trouble on a finished sleeve?",
"answers": [
"It deletes the smaller group",
"It opens the seams at every group border",
"It merges both groups into one"
],
"correct": 1,
"why": "The surfaces become separate where groups meet, so they can pull apart. Pressing it again welds them back."
}
],
"diagram": "zd-geometry"
},
{
"id": "t82",
"title": "Mirror And Weld",
"group": "Geometry",
"path": "Tool > Geometry > Modify Topology > Mirror And Weld",
"what": "Mirrors one side and welds the center boundary.",
"steps": [
"Align model to intended axis",
"Save",
"Execute",
"Inspect center."
],
"settings": "Uses axis and symmetry plane; verify source side.",
"use": "Build symmetric hardware or uniform base.",
"warning": "Asymmetric folds or details may be overwritten.",
"practice": {
"task": "Mirror a symmetrical base.",
"steps": [
"Duplicate a jacket base and add a mark on one side",
"Run Mirror And Weld on X",
"Check which side survived and inspect the center line"
],
"check": [
"You know which side is the source on your setup",
"The center has no gap or double points"
]
},
"source": "https://help.maxon.net/zbr/en-us/Content/html/reference-guide/tool/polymesh/geometry/geometry.html",
"quiz": [
{
"q": "You use Mirror And Weld on a jacket with a chest pocket on one side only. What happens?",
"answers": [
"One side is replaced by a mirror of the other",
"The pocket is averaged between both sides",
"Only the center seam is welded"
],
"correct": 0,
"why": "One half overwrites the other, so one-sided details are copied or lost."
}
],
"diagram": "zd-geometry"
},
{
"id": "t83",
"title": "Flip",
"group": "Display Properties",
"path": "Tool > Display Properties > Flip",
"what": "Reverses polygon facing direction.",
"steps": [
"Inspect normals",
"Click Flip",
"Verify external facing."
],
"settings": "Changes orientation, not thickness.",
"use": "Correct an inside-out garment panel.",
"warning": "Do not use Double display to conceal incorrect normals.",
"practice": {
"task": "Find and fix flipped faces.",
"steps": [
"Turn off Double and press Flip on a test plane",
"Orbit to see which side vanishes",
"Press Flip again"
],
"check": [
"You can recognize an inside-out mesh at a glance",
"The outside is visible with Double off"
]
},
"quiz": [
{
"q": "In the game engine your sleeve is invisible from outside but visible from inside. What is the fix in ZBrush?",
"answers": [
"Double, in Display Properties",
"Flip, in Display Properties",
"Divide once"
],
"correct": 1,
"why": "The normals point inward. Flip turns the faces around, while Double only hides the problem on screen."
}
],
"diagram": "zd-display-properties"
},
{
"id": "t84",
"title": "Double",
"group": "Display Properties",
"path": "Tool > Display Properties > Double",
"what": "Displays both faces of polygons.",
"steps": [
"Enable for inspecting thin panels",
"Disable to check orientation."
],
"settings": "Display only; no inner geometry is created.",
"use": "View single-sided Marvelous Designer fabric.",
"warning": "Not a substitute for physical thickness.",
"practice": {
"task": "Check a panel honestly.",
"steps": [
"Turn on Double and look at a thin panel from both sides",
"Turn it off and look again",
"Add real thickness to a copy"
],
"check": [
"You can tell the single surface from the thick copy",
"The thick copy looks right with Double off"
]
},
"quiz": [
{
"q": "With Double on, thin cloth looks fine from both sides. What have you learned about the export?",
"answers": [
"That it has real thickness",
"That its normals are correct",
"Nothing: the mesh is still a single surface"
],
"correct": 2,
"why": "Double is only a display option. Turn it off to check facing and thickness."
}
],
"diagram": "zd-display-properties"
},
{
"id": "t85",
"title": "Clear Mask",
"group": "Masking",
"path": "Tool > Masking > Clear Mask",
"what": "Removes mask protection from the active mesh.",
"steps": [
"Click Clear or use the appropriate canvas gesture",
"Verify surface."
],
"settings": "All masked areas become editable.",
"use": "Return to unrestricted sculpting.",
"warning": "Clear before global deformation if intended.",
"practice": {
"task": "Build the habit of clearing masks.",
"steps": [
"Paint a very light mask on a sleeve",
"Try a small Inflate and see the uneven result",
"Undo, clear the mask, repeat"
],
"check": [
"The second inflate is even",
"You can spot a faint mask in a light material"
]
},
"source": "https://help.maxon.net/zbr/en-us/Content/html/reference-guide/tool/polymesh/masking/masking.html",
"quiz": [
{
"q": "Your Inflate slider does nothing on part of the mesh. What is the quick check?",
"answers": [
"Raise Draw Size",
"Clear the mask and try again",
"Turn on PolyFrame colors"
],
"correct": 1,
"why": "A forgotten mask, sometimes a faint one, blocks edits. Clearing it is a fast test."
}
],
"diagram": "zd-masking"
},
{
"id": "t86",
"title": "Inverse Mask",
"group": "Masking",
"path": "Tool > Masking > Inverse Mask",
"what": "Swaps protected and unprotected areas.",
"steps": [
"Create a mask",
"Click Inverse",
"Inspect shading."
],
"settings": "Partial mask values are inverted as well.",
"use": "Protect everything except a pocket edge.",
"warning": "Check inversion before moving geometry.",
"practice": {
"task": "Mask small, edit large.",
"steps": [
"Mask only the cuff of a sleeve",
"Inverse the mask",
"Scale the cuff slightly with the Gizmo"
],
"check": [
"Only the cuff changed",
"The transition is as soft as your mask edge"
]
},
"source": "https://help.maxon.net/zbr/en-us/Content/html/reference-guide/tool/polymesh/masking/masking.html",
"quiz": [
{
"q": "You inverse a mask with soft edges. What happens to a point that was 30% masked?",
"answers": [
"It becomes fully masked",
"It stays at 30%",
"It becomes about 70% masked"
],
"correct": 2,
"why": "Partial values are swapped too, so soft transitions stay soft."
}
],
"diagram": "zd-masking"
},
{
"id": "t87",
"title": "Blur Mask",
"group": "Masking",
"path": "Tool > Masking > Blur Mask",
"what": "Softens mask transitions.",
"steps": [
"Paint mask",
"Apply BlurMask",
"Test a small deformation."
],
"settings": "Repeated blur spreads the transition.",
"use": "Blend folds into surrounding cloth.",
"warning": "Too much blur may affect nearby seams.",
"practice": {
"task": "Compare hard and soft mask edges.",
"steps": [
"Mask half a plane, duplicate it, and blur the mask on one copy",
"Move both the same amount",
"Compare the step"
],
"check": [
"The blurred copy has a ramp",
"The hard copy has a cliff"
]
},
"source": "https://help.maxon.net/zbr/en-us/Content/html/reference-guide/tool/polymesh/masking/masking.html",
"quiz": [
{
"q": "You move an unmasked collar and get a hard ridge where the mask ends. What should you do first next time?",
"answers": [
"Blur the mask",
"Sharpen the mask",
"Inverse the mask"
],
"correct": 0,
"why": "A blurred edge spreads the change over more points."
}
],
"diagram": "zd-masking"
},
{
"id": "t88",
"title": "Sharpen Mask",
"group": "Masking",
"path": "Tool > Masking > Sharpen Mask",
"what": "Increases contrast in mask transitions.",
"steps": [
"Paint a soft mask",
"Apply SharpenMask",
"Inspect boundary."
],
"settings": "Does not restore the exact original mask after blurring.",
"use": "Define a crisp reinforcement boundary.",
"warning": "Low mesh density limits mask precision.",
"practice": {
"task": "Control a mask's edge.",
"steps": [
"Mask a shape and note its outline",
"Blur three times, then sharpen three times",
"Compare with the original outline"
],
"check": [
"Small corners are gone",
"The edge is crisp again"
]
},
"source": "https://help.maxon.net/zbr/en-us/Content/html/reference-guide/tool/polymesh/masking/masking.html",
"quiz": [
{
"q": "You blur a mask four times, then sharpen it four times. What do you have?",
"answers": [
"The exact original mask",
"No mask",
"A similar mask, but not the exact original"
],
"correct": 2,
"why": "Blurring loses information that sharpening cannot restore. Undo is the exact way back."
}
],
"diagram": "zd-masking"
},
{
"id": "t89",
"title": "Mask By Feature",
"group": "Masking",
"path": "Tool > Masking > Mask By Feature",
"what": "Masks selected structural edge types.",
"steps": [
"Choose Border, Groups or Crease options",
"Execute",
"Inspect."
],
"settings": "Options determine which features are protected.",
"use": "Protect open sewing edges before smoothing.",
"warning": "Group boundaries may include unintended internal seams.",
"practice": {
"task": "Protect a hem while polishing.",
"steps": [
"Take a panel with an open edge",
"Mask By Features with only Border on",
"Apply a small Polish"
],
"check": [
"The hem did not move",
"The inside is smoother"
]
},
"source": "https://help.maxon.net/zbr/en-us/Content/html/reference-guide/tool/polymesh/masking/masking.html",
"quiz": [
{
"q": "You want to protect only the open edges of a panel before polishing. Which option do you use?",
"answers": [
"Border",
"Groups",
"Crease"
],
"correct": 0,
"why": "Mask By Features can target open borders, polygroup borders or creased edges, alone or together."
}
],
"diagram": "zd-masking"
},
{
"id": "t90",
"title": "Mask By Ambient Occlusion",
"group": "Masking",
"path": "Tool > Masking > Mask By Ambient Occlusion",
"what": "Derives a mask from geometric occlusion.",
"steps": [
"Select detailed mesh",
"Calculate mask",
"Inspect in flat material."
],
"settings": "Result depends on shape and sampling settings.",
"use": "Identify recessed seam regions for selective detail.",
"warning": "Not equivalent to an exported AO bake.",
"practice": {
"task": "Darken folds with an occlusion mask.",
"steps": [
"Run the mask on a folded sleeve",
"Look at it with a flat material",
"Inverse it and polypaint the folds slightly darker"
],
"check": [
"Color lands only in the folds",
"Open areas stay clean"
]
},
"source": "https://help.maxon.net/zbr/en-us/Content/html/reference-guide/tool/polymesh/masking/masking.html",
"quiz": [
{
"q": "Which area does an ambient occlusion mask mark most strongly?",
"answers": [
"The highest ridges",
"Deep folds and places where surfaces nearly meet",
"Areas facing the camera"
],
"correct": 1,
"why": "It measures how enclosed a point is, so creases and overlaps stand out."
}
],
"diagram": "zd-masking"
},
{
"id": "t91",
"title": "Group Masked Clear Mask",
"group": "Polygroups",
"path": "Tool > Polygroups > Group Masked Clear Mask",
"what": "Creates a group from masked polygons and clears the mask.",
"steps": [
"Mask region",
"Execute grouping",
"Enable PolyFrame."
],
"settings": "Group boundary follows available polygon topology.",
"use": "Label a knee reinforcement.",
"warning": "Mask precision cannot exceed mesh resolution.",
"practice": {
"task": "Turn masks into groups.",
"steps": [
"Mask a pocket shape on a sparse and a dense plane",
"Run the command on both",
"Compare the edges in PolyFrame"
],
"check": [
"The dense plane has the cleaner edge",
"The mask is gone on both"
]
},
"quiz": [
{
"q": "Group Masked Clear Mask gives a jagged polygroup edge. What limits it?",
"answers": [
"The mesh resolution",
"The mask color",
"The camera distance"
],
"correct": 0,
"why": "Groups are made of whole polygons, so a coarse mesh gives a stair-stepped edge."
}
],
"diagram": "zd-polygroups"
},
{
"id": "t92",
"title": "Group By Normals",
"group": "Polygroups",
"path": "Tool > Polygroups > Group By Normals",
"what": "Groups faces based on surface orientation.",
"steps": [
"Test on angular geometry",
"Adjust angle",
"Inspect groups."
],
"settings": "Angle threshold influences grouping granularity.",
"use": "Separate buckle sides from front faces.",
"warning": "Soft cloth can fragment into many groups.",
"practice": {
"task": "Group a hard-surface part.",
"steps": [
"Use a buckle or box with clear corners",
"Run Group By Normals at two angle settings",
"Compare with a wrinkled sleeve"
],
"check": [
"Each flat side of the buckle is one group",
"You can explain the sleeve's result"
]
},
"quiz": [
{
"q": "Group By Normals turns a wrinkled sleeve into dozens of groups. What does this tell you?",
"answers": [
"The sleeve has flipped faces",
"It suits angular shapes better than soft cloth",
"The sleeve needs UVs"
],
"correct": 1,
"why": "It splits where faces turn past an angle, and wrinkles do that everywhere."
}
],
"diagram": "zd-polygroups"
},
{
"id": "t93",
"title": "UV Groups",
"group": "Polygroups",
"path": "Tool > Polygroups > UV Groups",
"what": "Creates groups based on UV islands.",
"steps": [
"Ensure UVs exist",
"Run UV Groups",
"Inspect PolyFrame."
],
"settings": "UV layout determines grouping.",
"use": "Recover sewing panel labels from imported UVs.",
"warning": "Overlapping or fragmented UVs may not represent desired panels.",
"practice": {
"task": "Get pattern groups from UVs.",
"steps": [
"Import a garment that has UVs",
"Run the UV-based grouping",
"Compare group borders with the seams"
],
"check": [
"Groups match the pattern pieces",
"You noted any piece that is split wrongly"
]
},
"quiz": [
{
"q": "A Marvelous Designer jacket has clean UVs, one island per pattern piece. What is the quickest way to get a polygroup per piece?",
"answers": [
"Auto Groups",
"Group By Normals",
"UV Groups"
],
"correct": 2,
"why": "Each UV island becomes a group. Auto Groups would fail if the pieces are welded."
}
],
"diagram": "zd-polygroups"
},
{
"id": "t94",
"title": "Grow / Shrink Visibility",
"group": "Visibility",
"path": "Tool > Visibility > Grow / Shrink Visibility",
"what": "Expands or contracts visible polygon regions.",
"steps": [
"Isolate a patch",
"Use Grow or Shrink",
"Inspect border."
],
"settings": "Operates through mesh adjacency.",
"use": "Expose one extra row around a pocket seam.",
"warning": "Disconnected islands do not grow across empty space.",
"practice": {
"task": "Step a selection outward.",
"steps": [
"Isolate one polygroup on a sleeve",
"Press Grow three times",
"Press Shrink once"
],
"check": [
"Each press changed the border by one ring",
"Separate parts never appeared"
]
},
"quiz": [
{
"q": "You isolated a cuff and want one more ring of polygons around it. What do you use?",
"answers": [
"GrowMask",
"Grow, in Visibility",
"Divide"
],
"correct": 1,
"why": "Grow adds connected neighbors to the visible area. It cannot jump to a separate shell."
}
],
"diagram": "zd-visibility"
},
{
"id": "t95",
"title": "StoreMT",
"group": "Morph Target",
"path": "Tool > Morph Target > StoreMT",
"what": "Stores current point positions for later restoration.",
"steps": [
"Store before detailing",
"Sculpt",
"Use Morph brush to restore selected regions."
],
"settings": "Requires compatible point count and order.",
"use": "Remove unwanted seam detail locally.",
"warning": "Topology changes can invalidate the stored target.",
"practice": {
"task": "Set up a safety net.",
"steps": [
"Go to the top level of a clean patch and press StoreMT",
"Sculpt a seam that runs too far",
"Use the Morph brush to pull back only the extra part"
],
"check": [
"The good part of the seam is untouched",
"The removed part matches the clean surface"
]
},
"quiz": [
{
"q": "When should you press StoreMT for a safe way to undo part of your detailing later?",
"answers": [
"After the detail is finished",
"After changing the topology",
"Right before you start the detail"
],
"correct": 2,
"why": "The target is a snapshot of that moment. Take it while the surface is still clean."
}
],
"diagram": "zd-morph-target"
},
{
"id": "t96",
"title": "Switch Morph Target",
"group": "Morph Target",
"path": "Tool > Morph Target > Switch Morph Target",
"what": "Swaps current mesh shape with the stored target.",
"steps": [
"Store a target",
"Edit",
"Click Switch to compare."
],
"settings": "Point correspondence must remain intact.",
"use": "Compare before and after fabric deformation.",
"warning": "Save before major edits.",
"practice": {
"task": "Do a before and after check.",
"steps": [
"Store a target on a clean sleeve",
"Sculpt two folds",
"Press Switch several times while looking at the outline"
],
"check": [
"You can compare both states",
"You end on the sculpted version"
]
},
"quiz": [
{
"q": "You press Switch and your sculpted folds vanish. What happened?",
"answers": [
"The mesh now shows the stored shape, and the folds are in the target",
"The folds were deleted",
"The folds moved to a layer"
],
"correct": 0,
"why": "Switch swaps the two shapes. Press it again to get back."
}
],
"diagram": "zd-morph-target"
},
{
"id": "t97",
"title": "Layer Intensity",
"group": "Layers",
"path": "Tool > Layers > Layer Intensity",
"what": "Scales the contribution of recorded layer detail.",
"steps": [
"Record a sculpt layer",
"Stop recording",
"Adjust intensity."
],
"settings": "Works with compatible layer and subdivision state.",
"use": "Tune seam depth independently of folds.",
"warning": "Extreme values may create unnatural displacement.",
"practice": {
"task": "Tune folds with a layer slider.",
"steps": [
"Record folds on a new layer, then stop recording",
"Try 0.3, 0.7, 1 and 1.3",
"Pick one from a normal viewing distance"
],
"check": [
"The base shape is untouched at 0",
"You chose by eye, not by number"
]
},
"quiz": [
{
"q": "A wrinkle layer is at 0.5 intensity. You need it stronger than you originally sculpted it. What do you do?",
"answers": [
"Duplicate the mesh and merge both",
"Divide the mesh once more",
"Set its intensity above 1"
],
"correct": 2,
"why": "1 is the strength you recorded. Higher values exaggerate it, and can cause artifacts."
}
],
"diagram": "zd-layers"
},
{
"id": "t98",
"title": "Noise Scale",
"group": "Surface",
"path": "Tool > Surface > Noise > Noise Scale",
"what": "Controls procedural noise frequency on the model.",
"steps": [
"Open NoiseMaker",
"Adjust scale",
"Preview at garment size."
],
"settings": "Scale depends on noise mapping and model dimensions.",
"use": "Match woven fabric grain to reference.",
"warning": "Do not judge texture only at extreme zoom.",
"practice": {
"task": "Match a weave to real life.",
"steps": [
"Append a button-sized disc to a jacket",
"Open Noise and set the scale beside it",
"Check at full view and close up"
],
"check": [
"The weave looks believable at both distances",
"You noted the scale that worked"
]
},
"quiz": [
{
"q": "Your denim weave looks right zoomed in, but like burlap at full-jacket view. What is wrong?",
"answers": [
"The noise scale is too large for the garment",
"The mesh has too many polygons",
"The noise strength is negative"
],
"correct": 0,
"why": "Judge scale against something of known size, such as a button, at normal viewing distance."
}
],
"diagram": "zd-surface"
},
{
"id": "t99",
"title": "Apply to Mesh",
"group": "Surface",
"path": "Tool > Surface > Apply to Mesh",
"what": "Converts preview surface noise into mesh displacement.",
"steps": [
"Subdivide adequately",
"Preview",
"Apply to mesh",
"Inspect."
],
"settings": "Requires sufficient polygon density.",
"use": "Create high-poly fabric grain for baking.",
"warning": "Keep a clean copy; applied noise changes geometry.",
"practice": {
"task": "Find the density a weave needs.",
"steps": [
"Set a fine noise on a small patch",
"Apply it to copies at three subdivision levels",
"Compare with the preview"
],
"check": [
"You know the lowest level that holds the pattern",
"You kept an unapplied copy"
]
},
"quiz": [
{
"q": "You press Apply To Mesh on a mesh with 20 thousand polygons and the weave disappears. Why?",
"answers": [
"The noise was already applied",
"There are too few points to carry the fine pattern",
"The mesh had UVs"
],
"correct": 1,
"why": "The preview is drawn at screen level. Applied noise is limited to real points."
}
],
"diagram": "zd-surface"
},
{
"id": "t100",
"title": "Freeze SubDivision Levels",
"group": "Geometry",
"path": "Tool > Geometry",
"what": "Temporarily removes subdivision levels while retaining a reference for restoring detail.",
"steps": [
"Save a copy",
"Freeze levels",
"Perform supported topology edits",
"Unfreeze and inspect."
],
"settings": "Restoration uses projection and can introduce artifacts.",
"use": "Repair a garment base without manually rebuilding every level.",
"warning": "Not a substitute for a backup.",
"practice": {
"task": "Change topology under a detailed mesh.",
"steps": [
"Save a copy of a detailed mesh with several levels",
"Turn on the freeze, make a small topology change, turn it off",
"Compare with the copy"
],
"check": [
"The levels are back",
"You found and noted any projection errors"
]
},
"quiz": [
{
"q": "What is Freeze SubDivision Levels meant to help with?",
"answers": [
"Changing topology, for example with DynaMesh, and getting high-level detail back",
"Protecting levels from being deleted by accident",
"Speeding up the viewport"
],
"correct": 0,
"why": "It sets the levels aside, lets you change the base, then projects the detail back when you turn it off."
}
],
"diagram": "zd-geometry"
},
{
"id": "t101",
"title": "Smooth subdivision versus linear subdivision",
"group": "Geometry",
"path": "Tool > Geometry > Smt",
"what": "Controls whether dividing interpolates the existing surface or merely adds polygons.",
"steps": [
"Duplicate a low-poly pocket",
"Divide with Smt on and off",
"Compare its silhouette."
],
"settings": "Off preserves the existing faceted shape; on rounds uncreased edges.",
"use": "Choose how to retain sharp garment borders.",
"warning": "Smoothing can shrink thin panels.",
"practice": {
"task": "Hold a pocket's silhouette.",
"steps": [
"Make three copies of a low-poly flap",
"Divide one with Smt, one without, one with Smt and creased borders",
"Overlay the outlines"
],
"check": [
"Only the plain Smt copy shrinks",
"You can say when you would pick each method"
]
},
"quiz": [
{
"q": "You divide a square pocket flap and want its corners exactly where they are. What is the safest choice?",
"answers": [
"Turn Smt on and add noise",
"Turn Smt off for that division",
"Turn on symmetry"
],
"correct": 1,
"why": "Smoothing pulls corners inward. Turning Smt off, or creasing, keeps them."
}
],
"diagram": "zd-geometry"
},
{
"id": "t102",
"title": "ZRemesher retry and guide strategy",
"group": "Geometry",
"path": "Tool > Geometry > ZRemesher",
"what": "Rebuilds quad flow with user constraints, not exact seam correspondence.",
"steps": [
"Isolate flat panels",
"Set target",
"Test guide curves",
"Compare border counts before Maya cleanup."
],
"settings": "More constraints can prevent reaching the requested count.",
"use": "Prepare flattened MD patterns for cleanup.",
"warning": "Do not assume equal border vertex counts.",
"practice": {
"task": "Fix a spiral.",
"steps": [
"ZRemesh a sleeve with no guides and look for spirals",
"Draw three ring guides",
"Remesh and compare"
],
"check": [
"Loops close on themselves around the arm",
"Fewer than five guides were needed"
]
},
"quiz": [
{
"q": "ZRemesher spirals up a sleeve. What is a good first move?",
"answers": [
"Keep pressing ZRemesher with the same settings",
"Raise the target count a lot",
"Add two or three clean ring guides and try again"
],
"correct": 2,
"why": "Spirals come from unclear flow. A few guides at cuff, elbow and shoulder tell it where loops belong."
}
],
"diagram": "zd-geometry"
},
{
"id": "t103",
"title": "Projection distance troubleshooting",
"group": "Geometry",
"path": "Tool > SubTool > Project",
"what": "Limits the distance used to recover detail from visible reference surfaces.",
"steps": [
"Hide nearby pockets",
"Project a single panel at low level",
"Increase subdivisions gradually."
],
"settings": "Use the smallest distance that captures the intended surface.",
"use": "Recover folds from the simulated garment.",
"warning": "Large distances can capture the opposite side of thin cloth.",
"practice": {
"task": "Project onto thin cloth.",
"steps": [
"Duplicate a collar, ZRemesh the copy and show only the pair",
"Project at level 1 with a small Dist",
"Divide and project again, level by level"
],
"check": [
"No points jumped to the other side",
"Detail returned step by step"
]
},
"quiz": [
{
"q": "Project All on a two-sided collar pulls the outer face onto the inner one. What is the cause?",
"answers": [
"PA Blur is too low",
"Dist reaches further than the collar is thick",
"The collar has polygroups"
],
"correct": 1,
"why": "If the reach is longer than the gap, points can land on the wrong side."
}
],
"diagram": "zd-geometry"
},
{
"id": "t104",
"title": "Dynamic thickness",
"group": "Geometry",
"path": "Tool > Geometry > Dynamic Subdiv",
"what": "Previews thickness without immediately committing the underlying mesh.",
"steps": [
"Enable Dynamic",
"Adjust Thickness and Offset",
"Inspect open borders",
"Apply only on a copy."
],
"settings": "Thickness is a preview until applied.",
"use": "Test fabric shell thickness before baking.",
"warning": "Intersecting panels can produce overlapping walls.",
"practice": {
"task": "Preview, then commit thickness.",
"steps": [
"Turn on Dynamic Subdiv on a single-sided panel",
"Adjust Thickness and look at the open edges",
"Press Apply on a copy and compare in PolyFrame"
],
"check": [
"The copy has real side faces",
"The original is still a single surface"
]
},
"quiz": [
{
"q": "You like a shirt's look with Dynamic Subdiv thickness. What must happen before Maya sees that thickness?",
"answers": [
"Store Config",
"Turn on Double",
"Apply it, so the preview becomes real polygons"
],
"correct": 2,
"why": "Dynamic thickness is a live preview. Export uses what is really in the mesh."
}
],
"diagram": "zd-geometry"
},
{
"id": "t105",
"title": "QGrid preview",
"group": "Geometry",
"path": "Tool > Geometry > Dynamic Subdiv",
"what": "Previews a subdivided grid structure on low polygon surfaces.",
"steps": [
"Enable Dynamic",
"Adjust QGrid and inspect corners",
"Compare SmoothSubdiv."
],
"settings": "Preview controls are not the actual subdivision history.",
"use": "Evaluate pocket panel corners.",
"warning": "Do not mistake preview polygons for export geometry.",
"practice": {
"task": "Explore QGrid on a simple form.",
"steps": [
"Turn on Dynamic Subdiv on a low-poly buckle",
"Step QGrid from 0 to 3",
"Lower Coverage and watch where polygons gather"
],
"check": [
"You saw polygons move toward the edges",
"The base polygon count never changed"
]
},
"quiz": [
{
"q": "What does raising QGrid by one step do to the displayed polygon count?",
"answers": [
"Multiplies it by about four",
"Adds one edge loop",
"Doubles it"
],
"correct": 0,
"why": "Each step splits every face into a grid. It climbs fast, and it is still only a preview."
}
],
"diagram": "zd-geometry"
},
{
"id": "t106",
"title": "Standard",
"group": "Brushes",
"path": "Brush > Standard",
"what": "Raises or lowers a surface using the active alpha and falloff.",
"steps": [
"Select Standard",
"Choose ZAdd or ZSub",
"Test on a subdivided panel."
],
"settings": "Lower Z Intensity for shallow detail.",
"use": "Create soft raised seam shapes.",
"warning": "Repeated strokes accumulate height.",
"practice": {
"task": "Sculpt an even hem ridge.",
"steps": [
"Subdivide a panel to a comfortable density",
"Draw one ridge in a single LazyMouse stroke",
"Draw a second with repeated strokes"
],
"check": [
"The first has a steady height",
"You can see the bumps in the second"
]
},
"quiz": [
{
"q": "Repeated Standard strokes over the same spot give a growing hump. What do you change for an even ridge?",
"answers": [
"Many quick strokes at full intensity",
"A lower subdivision level",
"One steady stroke at a planned intensity"
],
"correct": 2,
"why": "Strokes add up. Decide the height, then lay it down in one pass."
}
],
"diagram": "zd-brushes"
},
{
"id": "t107",
"title": "ClayBuildup",
"group": "Brushes",
"path": "Brush > ClayBuildup",
"what": "Builds volume through overlapping sculpting strokes.",
"steps": [
"Use short strokes along fold direction",
"Smooth gently afterward."
],
"settings": "Adjust intensity and alpha to reduce ridges.",
"use": "Build compression folds at elbows.",
"warning": "Too much buildup looks like clay rather than cloth.",
"practice": {
"task": "Build one elbow fold.",
"steps": [
"Lay short strokes along the fold's direction",
"Smooth lightly along the fold, not across it",
"Sharpen only the top edge"
],
"check": [
"The fold has a soft side and a tight side",
"No stroke marks are left"
]
},
"quiz": [
{
"q": "Your ClayBuildup folds look like clay strips. What brings back cloth?",
"answers": [
"Lower the intensity and blend along the fold",
"Add more crossing strokes",
"Switch to a square alpha"
],
"correct": 0,
"why": "Follow the direction of the tension, then smooth lightly so the strokes disappear."
}
],
"diagram": "zd-brushes"
},
{
"id": "t108",
"title": "Smooth",
"group": "Brushes",
"path": "Brush > Smooth (hold Shift)",
"what": "Relaxes surface detail and reduces local irregularity.",
"steps": [
"Hold Shift",
"Stroke across a test fold",
"Compare before and after."
],
"settings": "Shift brush settings can be adjusted while Shift is held.",
"use": "Remove projection spikes.",
"warning": "Smoothing may erase seam definition.",
"practice": {
"task": "Smooth without losing detail.",
"steps": [
"Sculpt a fold beside a seam line",
"Mask the seam",
"Hold Shift and smooth the fold at low intensity"
],
"check": [
"The seam is still crisp",
"The fold has a softer transition"
]
},
"quiz": [
{
"q": "You hold Shift to soften a fold, and the stitch line next to it disappears. How do you avoid that?",
"answers": [
"Hold Shift for longer",
"Mask the stitching, or lower Smooth's intensity",
"Smooth at the highest zoom"
],
"correct": 1,
"why": "Smooth evens out everything it touches. Protect detail, or do it before adding detail."
}
],
"diagram": "zd-brushes"
},
{
"id": "t109",
"title": "Pinch",
"group": "Brushes",
"path": "Brush > Pinch",
"what": "Pulls surface points toward the stroke center.",
"steps": [
"Use low intensity on either side of a fold",
"Inspect wireframe."
],
"settings": "Small draw size localizes the effect.",
"use": "Sharpen a compressed fabric ridge.",
"warning": "Excess pinching creates dense, stretched topology.",
"practice": {
"task": "Tighten a fold crest.",
"steps": [
"Sculpt a soft fold",
"Run Pinch lightly once along the crest",
"Check the wireframe"
],
"check": [
"The crest is crisper",
"Quads are not crushed into lines"
]
},
"quiz": [
{
"q": "Where does Pinch help most on cloth?",
"answers": [
"Tightening the crest of a fold that already exists",
"Building a new fold from flat cloth",
"Adding thickness to a hem"
],
"correct": 0,
"why": "It draws points together. It sharpens a form but does not create volume."
}
],
"diagram": "zd-brushes"
},
{
"id": "t110",
"title": "hPolish",
"group": "Brushes",
"path": "Brush > hPolish",
"what": "Flattens local surface regions toward a sculpting plane.",
"steps": [
"Stroke lightly across raised areas",
"Change viewing angle."
],
"settings": "Brush size controls affected area.",
"use": "Flatten a buckle or reinforced edge.",
"warning": "Avoid flattening natural fabric curvature.",
"practice": {
"task": "Polish the right material.",
"steps": [
"Add small dents to a buckle and a sleeve",
"Use hPolish on both",
"Compare from a low light angle"
],
"check": [
"The buckle has crisp planes",
"You can see why the sleeve looks wrong"
]
},
"quiz": [
{
"q": "hPolish on a sleeve leaves flat patches. What does that tell you?",
"answers": [
"The intensity is too low",
"It is a planing brush that suits hard parts or pressed edges",
"The sleeve needs polygroups"
],
"correct": 1,
"why": "It flattens toward a plane. That is good on buckles and leather edges, but it kills cloth curvature."
}
],
"diagram": "zd-brushes"
},
{
"id": "t111",
"title": "Inflate brush",
"group": "Brushes",
"path": "Brush > Inflate",
"what": "Moves surface points along their normals.",
"steps": [
"Apply low intensity to a seam ridge",
"Inspect reverse side."
],
"settings": "ZSub reverses the effect.",
"use": "Add subtle padding to a pocket lip.",
"warning": "Thin geometry may self-intersect.",
"practice": {
"task": "Fatten a hem safely.",
"steps": [
"Turn on BackfaceMask",
"Inflate the hem in light passes",
"Check the underside after each pass"
],
"check": [
"The hem looks fuller",
"Nothing pokes through"
]
},
"quiz": [
{
"q": "You inflate a thin hem and dark spots appear. What is likely happening?",
"answers": [
"The material is broken",
"The hem lost its UVs",
"The front and back surfaces are crossing"
],
"correct": 2,
"why": "Inflate moves along normals, and thin walls soon pass through each other."
}
],
"diagram": "zd-brushes"
},
{
"id": "t112",
"title": "Move Topological",
"group": "Brushes",
"path": "Brush > Move Topological",
"what": "Moves connected surfaces while limiting effects on nearby disconnected geometry.",
"steps": [
"Select brush",
"Drag a pocket island",
"Compare with Move."
],
"settings": "Connectivity matters more than proximity.",
"use": "Adjust loose pocket fabric.",
"warning": "Welded pieces are not disconnected islands.",
"practice": {
"task": "Move one layer of two.",
"steps": [
"Make a flap that sits close to a shell as a separate island in the same SubTool",
"Drag it with Move, then undo",
"Drag it with Move Topological"
],
"check": [
"Move dragged both",
"Move Topological moved only the flap"
]
},
"quiz": [
{
"q": "You need to move an upper lip or pocket flap without dragging the surface right behind it. Which brush?",
"answers": [
"Move",
"Move Topological",
"Inflate"
],
"correct": 1,
"why": "It follows the mesh connection, so nearby but unconnected areas stay put."
}
],
"diagram": "zd-brushes"
},
{
"id": "t113",
"title": "Z Intensity",
"group": "Brushes",
"path": "Top shelf > Z Intensity",
"what": "Controls sculpting depth or strength for the active brush.",
"steps": [
"Test several values at identical draw size on a copy."
],
"settings": "Effect depends on brush, pressure and mesh density.",
"use": "Tune subtle stitching and fabric folds.",
"warning": "A numeric value is not a physical depth.",
"practice": {
"task": "Learn your brush's real strength.",
"steps": [
"On one panel, draw at intensity 10, 20 and 40 at the same zoom",
"Zoom out by half and repeat 20",
"Compare the depths"
],
"check": [
"You can see how zoom changes the result",
"You wrote down a good seam value"
]
},
"quiz": [
{
"q": "The same Z Intensity gives a deeper groove after you zoom out. Why?",
"answers": [
"Zoom lowers mesh density",
"Perspective is on",
"The brush now covers more of the model"
],
"correct": 2,
"why": "With a screen-sized brush, zooming out makes it larger on the model, and depth goes up with it."
}
],
"diagram": "zd-brushes"
},
{
"id": "t114",
"title": "Draw Size",
"group": "Brushes",
"path": "Top shelf > Draw Size",
"what": "Controls the active brush footprint.",
"steps": [
"Set size",
"Test on panels at consistent zoom."
],
"settings": "Dynamic draw size can change how size responds to zoom.",
"use": "Match seam width to garment scale.",
"warning": "Screen size is not a millimeter measurement.",
"practice": {
"task": "Match marks on two sleeves.",
"steps": [
"Stamp a stitch on the left sleeve",
"Turn the model without zooming",
"Stamp the right sleeve and compare"
],
"check": [
"The stitches match in size",
"You know if Dynamic size is on or off"
]
},
"quiz": [
{
"q": "You want the same stitch size on the left and the right sleeve. What is the simplest rule?",
"answers": [
"Keep the zoom and Draw Size the same for both",
"Use a bigger Draw Size on the second",
"Change Focal Shift between them"
],
"correct": 0,
"why": "Draw Size is tied to the view unless dynamic sizing handles it, so consistent zoom gives consistent marks."
}
],
"diagram": "zd-brushes"
},
{
"id": "t115",
"title": "Focal Shift",
"group": "Brushes",
"path": "Top shelf > Focal Shift",
"what": "Changes the distribution of brush falloff.",
"steps": [
"Compare positive and negative values with the same alpha."
],
"settings": "Negative values generally produce a harder center-to-edge transition.",
"use": "Sharpen or soften seam profiles.",
"warning": "Hard falloff can leave visible edges.",
"practice": {
"task": "See falloff on a flat panel.",
"steps": [
"Stamp the same brush at Focal Shift -80, 0 and +50",
"Look at a low light angle",
"Pick one for a fold and one for a seam"
],
"check": [
"You can match each value to its profile",
"Your fold value has no visible rim"
]
},
"quiz": [
{
"q": "Your seam brush leaves a hard step at its rim. Which way do you move Focal Shift?",
"answers": [
"Toward negative, for a softer edge",
"It has no effect on the rim",
"Toward positive, for a softer edge"
],
"correct": 2,
"why": "Focal Shift moves the inner circle. More negative keeps full strength almost to the rim."
}
],
"diagram": "zd-brushes"
},
{
"id": "t116",
"title": "BackfaceMask",
"group": "Brushes",
"path": "Brush > Auto Masking > BackfaceMask",
"what": "Reduces brush influence on polygons facing away from the stroke.",
"steps": [
"Enable for thin cloth",
"Test both sides."
],
"settings": "Angle and brush behavior affect masking.",
"use": "Prevent sculpting through a thin sleeve.",
"warning": "It does not guarantee isolation of overlapping layers.",
"practice": {
"task": "Protect the back of thin cloth.",
"steps": [
"Make a thin, two-sided panel",
"Draw a groove with BackfaceMask off and look at the back",
"Undo, turn it on and repeat"
],
"check": [
"The back is clean the second time",
"You noticed any limits near the edges"
]
},
"quiz": [
{
"q": "You sculpt on a thin cape and the inside changes too. What do you turn on?",
"answers": [
"BackfaceMask",
"Mask By Features",
"Double"
],
"correct": 0,
"why": "It masks surfaces that face away from you while you sculpt."
}
],
"diagram": "zd-brushes"
},
{
"id": "t117",
"title": "Mask By Polygroups",
"group": "Brushes",
"path": "Brush > Auto Masking > Mask By Polygroups",
"what": "Restricts brush effects by polygroup membership.",
"steps": [
"Set high value",
"Start stroke on the intended group",
"Test border."
],
"settings": "Lower values allow partial influence across groups.",
"use": "Preserve adjacent stretch panels.",
"warning": "A group boundary is not necessarily an open seam.",
"practice": {
"task": "Sculpt up to a border and stop there.",
"steps": [
"Give cuff and sleeve separate polygroups",
"Set the slider to 100 and stroke across the border",
"Repeat at 50"
],
"check": [
"At 100 the line stops at the border",
"At 50 it continues, but weaker"
]
},
"quiz": [
{
"q": "Mask By Polygroups is at 100 and you start a stroke on the cuff. What can the stroke affect?",
"answers": [
"Only groups other than the cuff",
"Only the cuff's polygroup",
"All groups at half strength"
],
"correct": 1,
"why": "At 100, the group you start on is the only one you can edit."
}
],
"diagram": "zd-brushes"
},
{
"id": "t118",
"title": "WrapMode",
"group": "Brushes",
"path": "Brush > Curve > WrapMode",
"what": "Repeats brush influence across a tiling surface.",
"steps": [
"Use a flat tile",
"Enable WrapMode",
"Paint across an edge."
],
"settings": "Higher values repeat influence over additional tiles.",
"use": "Create tileable fabric sculpt details.",
"warning": "Use a suitable planar tiling mesh.",
"practice": {
"task": "Make a small tiling weave.",
"steps": [
"Start with a dense, square plane",
"Raise WrapMode and sculpt across the edges",
"Turn the result into an alpha and repeat it"
],
"check": [
"The pattern crosses the edges without a break",
"No line shows when it repeats"
]
},
"quiz": [
{
"q": "What is WrapMode most useful for?",
"answers": [
"Making tileable patterns on a plane",
"Wrapping a curve around a sleeve",
"Welding a tube's edges"
],
"correct": 0,
"why": "Strokes that leave one edge continue on the other, so the pattern repeats without a seam."
}
],
"diagram": "zd-brushes"
},
{
"id": "t119",
"title": "Save As",
"group": "Brushes",
"path": "Brush > Save As",
"what": "Saves a custom brush preset to disk.",
"steps": [
"Configure brush, alpha and stroke",
"Save ZBP",
"Reload and test."
],
"settings": "Startup brush placement differs from LightBox storage.",
"use": "Build a reusable tactical seam library.",
"warning": "Keep copies of source alphas separately.",
"practice": {
"task": "Save and test a custom brush.",
"steps": [
"Tune a seam brush, including its alpha and stroke",
"Use Brush > Save As with a clear name",
"Restart ZBrush and load it"
],
"check": [
"It draws the same as before",
"The file sits in a folder you back up"
]
},
"quiz": [
{
"q": "You tuned a perfect stitch brush. What makes sure you still have it next month?",
"answers": [
"Leaving it selected when you quit",
"Saving it as a ZBP file with Save As",
"Saving the SubTool"
],
"correct": 1,
"why": "Brush changes last only for the session unless you save the brush itself."
}
],
"diagram": "zd-brushes"
},
{
"id": "t120",
"title": "Create InsertMesh",
"group": "Brushes",
"path": "Brush > Create InsertMesh",
"what": "Creates an insertion brush using a mesh as its source.",
"steps": [
"Prepare a small stitch or buckle mesh",
"Create insert brush",
"Test on a target."
],
"settings": "Source orientation and scale affect insertion.",
"use": "Build reusable hardware and stitch geometry.",
"warning": "Inserted geometry increases polygon count.",
"practice": {
"task": "Build a buckle insert brush.",
"steps": [
"Face a small buckle toward the camera",
"Create the InsertMesh brush",
"Insert it on flat and curved areas"
],
"check": [
"It lands upright",
"Its scale is easy to control as you drag"
]
},
"quiz": [
{
"q": "Your inserted buckles arrive lying on their side. When do you fix that?",
"answers": [
"After inserting, one at a time",
"By changing the base mesh's normals",
"Before creating the brush, by facing the buckle toward the camera"
],
"correct": 2,
"why": "The brush records the mesh as you see it when you create it, so set up the view first."
}
],
"diagram": "zd-brushes"
},
{
"id": "t121",
"title": "FreeHand",
"group": "Stroke",
"path": "Stroke > FreeHand",
"what": "Applies continuous brush strokes following cursor movement.",
"steps": [
"Select stroke",
"Drag along a seam",
"Vary pressure."
],
"settings": "Spacing and LazyMouse affect continuity.",
"use": "Sculpt continuous seam channels.",
"warning": "Uneven hand speed can produce inconsistent results.",
"practice": {
"task": "Draw a seam in one go.",
"steps": [
"Choose DamStandard with the FreeHand stroke",
"Trace a pocket edge in one stroke",
"Repeat with LazyMouse on"
],
"check": [
"There are no gaps",
"The LazyMouse version is steadier"
]
},
"quiz": [
{
"q": "Which stroke suits a continuous sculpted seam line?",
"answers": [
"DragRect",
"FreeHand",
"DragDot"
],
"correct": 1,
"why": "FreeHand gives a flowing stroke. The other two place a single stamp."
}
],
"diagram": "zd-stroke"
},
{
"id": "t122",
"title": "DragRect",
"group": "Stroke",
"path": "Stroke > DragRect",
"what": "Places a single alpha stamp with drag-controlled scale and orientation.",
"steps": [
"Click and drag a fold or patch alpha",
"Release to commit."
],
"settings": "Size and angle follow the drag.",
"use": "Stamp corners, folds and isolated details.",
"warning": "Not suited for continuously repeating long seams.",
"practice": {
"task": "Place five believable wrinkles.",
"steps": [
"Load one wrinkle alpha",
"Stamp it five times, with a different size and angle each time",
"Vary the intensity too"
],
"check": [
"No two look like copies",
"They follow the pull of the cloth"
]
},
"quiz": [
{
"q": "You have one good wrinkle alpha. Which stroke lets you set its size and angle as you place it?",
"answers": [
"Dots",
"FreeHand",
"DragRect"
],
"correct": 2,
"why": "You drag out from the center, and the stamp grows and turns until you let go."
}
],
"diagram": "zd-stroke"
},
{
"id": "t123",
"title": "DragDot",
"group": "Stroke",
"path": "Stroke > DragDot",
"what": "Places a single movable brush impression before release.",
"steps": [
"Select an alpha",
"Drag to position",
"Release."
],
"settings": "Draw Size controls footprint.",
"use": "Position a single bar tack.",
"warning": "Check orientation before release.",
"practice": {
"task": "Place rivets precisely.",
"steps": [
"Set Draw Size to match one rivet",
"Use DragDot to place four at pocket corners",
"Compare with DragRect"
],
"check": [
"All four are the same size",
"Each sits exactly in its corner"
]
},
"quiz": [
{
"q": "You need to position a rivet stamp exactly, at a size you already set. Which stroke fits?",
"answers": [
"DragDot",
"DragRect",
"Spray"
],
"correct": 0,
"why": "DragDot keeps the Draw Size and lets you slide the stamp around before you release."
}
],
"diagram": "zd-stroke"
},
{
"id": "t124",
"title": "LazyRadius",
"group": "Stroke",
"path": "Stroke > Lazy Mouse > LazyRadius",
"what": "Controls the trailing distance between cursor and sculpt stroke.",
"steps": [
"Enable LazyMouse",
"Raise radius gradually",
"Trace a curve."
],
"settings": "Larger values stabilize motion but increase lag.",
"use": "Draw straight seam paths.",
"warning": "Tight corners can be rounded off.",
"practice": {
"task": "Trace a pocket with corners.",
"steps": [
"Trace a square pocket at a high LazyRadius",
"Repeat at a low one",
"Repeat once more, one stroke per side"
],
"check": [
"You have straight sides and sharp corners",
"You found a radius that suits you"
]
},
"quiz": [
{
"q": "With a high LazyRadius, your pocket corners come out round. What do you do?",
"answers": [
"Raise it further",
"Raise Z Intensity",
"Lower LazyRadius near corners, or stop and restart there"
],
"correct": 2,
"why": "The brush cuts corners because it trails far behind the cursor."
}
],
"diagram": "zd-stroke"
},
{
"id": "t125",
"title": "LazyStep",
"group": "Stroke",
"path": "Stroke > Lazy Mouse > LazyStep",
"what": "Controls spacing between repeated stroke samples.",
"steps": [
"Use a stitch alpha",
"Vary LazyStep",
"Inspect spacing."
],
"settings": "Spacing depends on brush footprint and stroke mode.",
"use": "Repeat stitches evenly.",
"warning": "Too little spacing merges stitches into a ridge.",
"practice": {
"task": "Space out a stitch line.",
"steps": [
"Load a single-stitch alpha and turn on LazyMouse",
"Draw lines at three LazyStep values",
"Compare with a photo of real topstitching"
],
"check": [
"Stitches are separate with small gaps",
"The spacing holds around a curve"
]
},
"quiz": [
{
"q": "Your separate stitches blend into one ridge. What do you raise?",
"answers": [
"LazyStep",
"LazyRadius",
"Focal Shift"
],
"correct": 0,
"why": "LazyStep spaces out the stamps. Too low, and they overlap."
}
],
"diagram": "zd-stroke"
},
{
"id": "t126",
"title": "Curve Mode",
"group": "Stroke",
"path": "Stroke > Curve > Curve Mode",
"what": "Allows compatible brushes to follow an editable curve.",
"steps": [
"Enable with a compatible brush",
"Draw curve",
"Adjust and test."
],
"settings": "Curve Step controls spacing for compatible insert brushes.",
"use": "Lay zipper teeth or stitches along a seam.",
"warning": "Curve editing and mesh commitment vary by brush.",
"practice": {
"task": "Adjust a strap after drawing it.",
"steps": [
"Pick a curve strap or tube brush and draw along a shoulder",
"Drag the curve to move it",
"Click elsewhere on the mesh to finish"
],
"check": [
"The strap followed your change",
"You know when the curve stops being live"
]
},
"quiz": [
{
"q": "You draw with a curve brush. What does the curve give you that FreeHand does not?",
"answers": [
"It needs no polygons",
"You can move the path after you draw it",
"It ignores Draw Size"
],
"correct": 1,
"why": "The curve stays live. Drag it to adjust, and click the mesh away from the curve to finish."
}
],
"diagram": "zd-stroke"
},
{
"id": "t127",
"title": "Curve Step",
"group": "Stroke",
"path": "Stroke > Curve > Curve Step",
"what": "Controls spacing of repeated elements along compatible curves.",
"steps": [
"Draw an insert curve",
"Adjust step",
"Redraw or update curve."
],
"settings": "Larger spacing separates repeats.",
"use": "Set stitch spacing along a pocket.",
"warning": "Spacing is relative to brush size, not physical units.",
"practice": {
"task": "Close up a chain.",
"steps": [
"Draw a curve with a repeating insert brush",
"Try three Curve Step values",
"Tap the curve to update it each time"
],
"check": [
"Links meet without crossing",
"You noted the value for that brush size"
]
},
"quiz": [
{
"q": "A chain of inserted links has gaps between them. Which way do you move Curve Step?",
"answers": [
"Lower, to bring the links closer",
"Higher, to bring the links closer",
"It has no effect on inserted meshes"
],
"correct": 0,
"why": "A larger step means more distance between repeats."
}
],
"diagram": "zd-stroke"
},
{
"id": "t128",
"title": "Import alpha",
"group": "Alpha",
"path": "Alpha > Import",
"what": "Loads an image as a grayscale brush pattern.",
"steps": [
"Import a clean height image",
"Choose brush",
"Test ZAdd and ZSub."
],
"settings": "High bit depth helps reduce banding.",
"use": "Import custom seams and woven patterns.",
"warning": "Normal maps are not height alphas.",
"practice": {
"task": "Import a height image properly.",
"steps": [
"Find or make a gray height image, 16-bit if you can",
"Import it and stamp it with ZAdd, then ZSub",
"Look at soft slopes under a low light"
],
"check": [
"No stepping is visible",
"You know what the image does in each mode"
]
},
"quiz": [
{
"q": "Your imported seam alpha shows visible stair-steps on soft slopes. What is the likely cause?",
"answers": [
"The image is square",
"The image is 8-bit",
"The image has a black background"
],
"correct": 1,
"why": "8-bit files have 256 heights. A 16-bit image gives smooth ramps."
}
],
"diagram": "zd-alpha"
},
{
"id": "t129",
"title": "MidValue",
"group": "Alpha",
"path": "Alpha > Modify > MidValue",
"what": "Adjusts the neutral height reference for alpha application.",
"steps": [
"Test a gray background alpha",
"Set midpoint",
"Compare surrounding surface."
],
"settings": "A midpoint near 0.5 suits many centered height maps.",
"use": "Avoid raised rectangles around seam stamps.",
"warning": "The correct midpoint depends on source encoding.",
"practice": {
"task": "Find the neutral point.",
"steps": [
"Make an alpha with a mid-gray background, one light and one dark shape",
"Stamp it at MidValue 0, 0.5 and 1",
"Look at the background each time"
],
"check": [
"At about 0.5 the background stays flat",
"One shape rises and the other sinks"
]
},
"quiz": [
{
"q": "An alpha's background is 50% gray and should not move the surface. What MidValue do you try?",
"answers": [
"0",
"1",
"About 0.5"
],
"correct": 2,
"why": "MidValue sets which gray counts as zero. Lighter pushes one way, darker the other."
}
],
"diagram": "zd-alpha"
},
{
"id": "t130",
"title": "Radial Fade",
"group": "Alpha",
"path": "Alpha > Modify > Radial Fade",
"what": "Fades alpha influence toward its perimeter.",
"steps": [
"Increase gradually",
"Stamp on a flat test panel."
],
"settings": "Higher fade softens the outer region.",
"use": "Blend standalone wrinkle stamps.",
"warning": "Can weaken intended detail at corners.",
"practice": {
"task": "Hide a stamp's edges.",
"steps": [
"Stamp a square texture alpha on a flat panel",
"Raise Radial Fade in steps and stamp again",
"Overlap several stamps"
],
"check": [
"The square outline is gone",
"The center still has full detail"
]
},
"quiz": [
{
"q": "You stamp a square skin alpha and see its square outline. What is the quick fix?",
"answers": [
"Raise the alpha's contrast",
"Raise Radial Fade",
"Turn on LazyMouse"
],
"correct": 1,
"why": "It fades the stamp from the center out, in a circle. The thumbnail will not show it."
}
],
"diagram": "zd-alpha"
},
{
"id": "t131",
"title": "Flip and Rotate",
"group": "Alpha",
"path": "Alpha palette",
"what": "Changes the orientation of the selected alpha.",
"steps": [
"Flip or rotate a directional seam",
"Stamp a test patch."
],
"settings": "Orientation also depends on stroke direction.",
"use": "Match zipper or asymmetric fold direction.",
"warning": "Do not accidentally reverse text or logos.",
"practice": {
"task": "Get four wrinkles from one alpha.",
"steps": [
"Take one uneven wrinkle alpha",
"Stamp the original, a horizontal flip, a vertical flip and a rotation",
"Place them on one sleeve"
],
"check": [
"They do not read as copies",
"Their direction fits the sleeve"
]
},
"quiz": [
{
"q": "You flip an alpha that contains a logo. What do you have to watch for?",
"answers": [
"The depth is doubled",
"The background turns white",
"The lettering reads backwards"
],
"correct": 2,
"why": "Flipping suits folds and cloth marks. Text and logos should only be rotated."
}
],
"diagram": "zd-alpha"
},
{
"id": "t132",
"title": "QMesh",
"group": "ZModeler",
"path": "Brush > ZModeler > Polygon Action",
"what": "Extrudes polygons with context-dependent merging behavior.",
"steps": [
"Hover polygon",
"Press Space",
"Select QMesh and target",
"Drag."
],
"settings": "Target determines which polygons move together.",
"use": "Model pocket gussets and simple hardware.",
"warning": "Check accidental welding to nearby surfaces.",
"practice": {
"task": "Cut a slot in a buckle.",
"steps": [
"Start with a low-poly box",
"Choose QMesh and a single-polygon target",
"Pull one face out, then push another through the box"
],
"check": [
"You have a raised part and a clean hole",
"No faces are left inside the hole"
]
},
"quiz": [
{
"q": "You drag QMesh inward until the face meets the opposite side. What does it do?",
"answers": [
"It cuts through and opens a hole",
"It stops at the surface",
"It creates a second SubTool"
],
"correct": 0,
"why": "QMesh reacts to nearby geometry. It can bridge, merge or remove faces, which plain Extrude does not."
}
],
"diagram": "zd-zmodeler"
},
{
"id": "t133",
"title": "Insert edge loop",
"group": "ZModeler",
"path": "Brush > ZModeler > Edge Action",
"what": "Adds edges along compatible topology loops.",
"steps": [
"Hover edge",
"Space",
"Choose Insert and suitable target",
"Click or drag."
],
"settings": "Loop continuity depends on topology.",
"use": "Add support loops to a buckle.",
"warning": "Triangles and poles can interrupt loop flow.",
"practice": {
"task": "Follow the loops.",
"steps": [
"Insert a loop on a clean box",
"Delete an edge to break the grid, then try again",
"Alt-click a loop to remove it"
],
"check": [
"You can predict where a loop will stop",
"The box is clean at the end"
]
},
"quiz": [
{
"q": "Your inserted edge loop stops halfway across a mesh. Why?",
"answers": [
"The mesh has UVs",
"Draw Size is too small",
"It ran into a pole or a triangle"
],
"correct": 2,
"why": "A loop follows quads. It ends where the grid is broken."
}
],
"diagram": "zd-zmodeler"
},
{
"id": "t134",
"title": "Bridge",
"group": "ZModeler",
"path": "Brush > ZModeler > Edge Action",
"what": "Creates connecting polygons between compatible edges or borders.",
"steps": [
"Choose Bridge and appropriate target",
"Select matching boundaries."
],
"settings": "Matching topology gives more predictable results.",
"use": "Join a small open panel gap.",
"warning": "Check normals and unwanted twists.",
"practice": {
"task": "Bridge two strips.",
"steps": [
"Make two strips with four edges each on the facing sides",
"Bridge them",
"Repeat with four against six"
],
"check": [
"The first bridge is flat, even quads",
"You can describe what went wrong in the second"
]
},
"quiz": [
{
"q": "Your bridge between two borders twists. What do you check first?",
"answers": [
"That both borders have matching point counts and direction",
"That both borders have the same material",
"That Dynamic Subdiv is on"
],
"correct": 0,
"why": "Bridge pairs points up. If they do not line up, the faces skew."
}
],
"diagram": "zd-zmodeler"
},
{
"id": "t135",
"title": "Delete polygon",
"group": "ZModeler",
"path": "Brush > ZModeler > Polygon Action",
"what": "Removes targeted polygons.",
"steps": [
"Hover face",
"Space",
"Choose Delete and target",
"Click."
],
"settings": "Single Poly and group targets affect different regions.",
"use": "Remove unwanted interior faces.",
"warning": "Leaves open borders; check shell intent.",
"practice": {
"task": "Delete with the right target.",
"steps": [
"On a copy of a box, delete a single polygon",
"Undo, then delete a whole polygroup",
"Close the opening again"
],
"check": [
"You used both targets on purpose",
"The final mesh has no holes"
]
},
"quiz": [
{
"q": "You delete one polygon from a solid buckle. What else changed?",
"answers": [
"The hole was capped automatically",
"The mesh is now open there",
"The buckle became two SubTools"
],
"correct": 1,
"why": "Deleting leaves a border. Booleans and thickness tools expect closed volumes."
}
],
"diagram": "zd-zmodeler"
},
{
"id": "t136",
"title": "Crease edge",
"group": "ZModeler",
"path": "Brush > ZModeler > Edge Action",
"what": "Marks selected edges to resist subdivision smoothing.",
"steps": [
"Hover edge",
"Choose Crease",
"Choose target",
"Test subdivision."
],
"settings": "Crease level determines how long sharpness persists.",
"use": "Retain pocket flap perimeter.",
"warning": "Excess creasing creates unnaturally sharp cloth.",
"practice": {
"task": "Crease a buckle on purpose.",
"steps": [
"Crease a full loop on a low-poly buckle",
"Crease one single edge elsewhere",
"Preview with Dynamic Subdiv"
],
"check": [
"The loop and the edge both stay sharp",
"The rest rounds smoothly"
]
},
"quiz": [
{
"q": "You crease one edge, but the whole loop goes sharp. What was set wrong?",
"answers": [
"The target, which was a complete edge loop",
"The crease level",
"The smoothing slider"
],
"correct": 0,
"why": "ZModeler applies the action to its target. Choose a single edge if that is all you want."
}
],
"diagram": "zd-zmodeler"
},
{
"id": "t137",
"title": "Transpose and pivot",
"group": "Gizmo",
"path": "Gizmo 3D",
"what": "Controls placement and orientation of the transformation center.",
"steps": [
"Activate Gizmo",
"Reposition pivot using unlock or Alt controls",
"Relock and transform."
],
"settings": "Pivot orientation determines axis directions.",
"use": "Rotate a zipper pull around its hinge.",
"warning": "Moving pivot is different from moving mesh.",
"practice": {
"task": "Swing a flap on its hinge.",
"steps": [
"Append a pocket flap",
"Move the unlocked pivot to the flap's top edge",
"Lock it and rotate"
],
"check": [
"The top edge stays in place",
"The lower edge swings out"
]
},
"quiz": [
{
"q": "You want to move the pivot to a hinge without moving the mesh. What do you do?",
"answers": [
"Drag the Gizmo normally",
"Unlock the Gizmo, or hold Alt, then move it",
"Mask the mesh first and drag"
],
"correct": 1,
"why": "Unlocked, the Gizmo moves alone. Lock it again before you rotate the part."
}
],
"diagram": "zd-gizmo"
},
{
"id": "t138",
"title": "Bend Curve",
"group": "Gizmo",
"path": "Gizmo 3D > Customize",
"what": "Deforms a mesh along an editable curve.",
"steps": [
"Select deformer on a copy",
"Place control points",
"Adjust bend",
"Accept."
],
"settings": "More control points allow localized bending.",
"use": "Curve webbing around a vest.",
"warning": "Deformation can stretch UVs and topology.",
"practice": {
"task": "Bend a strap around a shoulder.",
"steps": [
"Make two straps, one with 4 loops and one with 20",
"Apply Bend Curve to both",
"Accept the better one"
],
"check": [
"The dense strap bends smoothly",
"You kept a straight copy"
]
},
"quiz": [
{
"q": "A strap bends in sharp kinks with Bend Curve. What is usually missing?",
"answers": [
"A second SubTool",
"A UV layout",
"Enough edge loops along its length"
],
"correct": 2,
"why": "A deformer can only bend where there are points."
}
],
"diagram": "zd-gizmo"
},
{
"id": "t139",
"title": "Taper",
"group": "Gizmo",
"path": "Gizmo 3D > Customize",
"what": "Gradually changes cross-section along an axis.",
"steps": [
"Choose Taper",
"Orient Gizmo",
"Adjust handles",
"Accept."
],
"settings": "Axis orientation determines taper direction.",
"use": "Shape a pouch or strap end.",
"warning": "Preserve a reference before accepting.",
"practice": {
"task": "Taper a strap end.",
"steps": [
"Take a straight strap with even loops",
"Choose Taper in the Gizmo's Customize menu",
"Narrow only one end"
],
"check": [
"The width shrinks but the thickness does not",
"The other end is unchanged"
]
},
"quiz": [
{
"q": "Your Taper narrows the strap's thickness when you wanted its width. What do you change?",
"answers": [
"The Taper strength",
"The axis you drag, or the Gizmo's orientation",
"The strap's polygroups"
],
"correct": 1,
"why": "Taper works along an axis. Turn the Gizmo or use another handle."
}
],
"diagram": "zd-gizmo"
},
{
"id": "t140",
"title": "Polish By Features",
"group": "Deformation",
"path": "Tool > Deformation",
"what": "Smooths surfaces while taking mesh features into account.",
"steps": [
"Duplicate",
"Apply small increments",
"Inspect borders."
],
"settings": "Behavior depends on polygroups and mesh structure.",
"use": "Clean rough panel transitions.",
"warning": "May change intended silhouette.",
"practice": {
"task": "Clean a panel and keep its borders.",
"steps": [
"Give a rough buckle clean polygroups",
"Apply a small Polish By Features",
"Compare with plain Smooth on a copy"
],
"check": [
"Group borders are cleaner and still in place",
"The plain copy lost its corners"
]
},
"quiz": [
{
"q": "What does Polish By Features respect that a plain smooth does not?",
"answers": [
"UV borders",
"SubTool names",
"Polygroup and crease borders"
],
"correct": 2,
"why": "It smooths surfaces while holding structural lines, so set up groups first."
}
],
"diagram": "zd-deformation"
},
{
"id": "t141",
"title": "Offset",
"group": "Deformation",
"path": "Tool > Deformation > Offset",
"what": "Translates selected geometry along enabled axes.",
"steps": [
"Select axis",
"Apply small slider movement",
"Compare alignment."
],
"settings": "Masking can restrict affected regions.",
"use": "Align a separate accessory.",
"warning": "Units are not automatically millimeters.",
"practice": {
"task": "Nudge a pocket off the surface.",
"steps": [
"Choose only the axis that points away from the shell",
"Offset in very small steps",
"Undo and try the same with a masked half"
],
"check": [
"The pocket clears the shell slightly",
"Masked points stayed put"
]
},
"quiz": [
{
"q": "You type 1 in Offset, expecting one centimeter, and the part jumps far. Why?",
"answers": [
"The slider is not measured in real units",
"The Y axis was locked",
"The part has no pivot"
],
"correct": 0,
"why": "Treat it as a relative nudge. For real sizes, use proper scale tools or a reference."
}
],
"diagram": "zd-deformation"
},
{
"id": "t142",
"title": "Spherize",
"group": "Deformation",
"path": "Tool > Deformation > Spherize",
"what": "Moves geometry toward a spherical form.",
"steps": [
"Mask protected areas",
"Test a low value",
"Undo if needed."
],
"settings": "Axis toggles influence direction.",
"use": "Round a simple padded component.",
"warning": "Not appropriate for preserving precise garment contours.",
"practice": {
"task": "Dome a button.",
"steps": [
"Mask the rim of a dense disc",
"Apply a low Spherize on the chosen axes",
"Clear the mask and smooth the transition"
],
"check": [
"The rim is still round and flat",
"The top has a gentle dome"
]
},
"quiz": [
{
"q": "You need a quick button dome from a dense disc. How should you use Spherize?",
"answers": [
"At full strength on the whole disc",
"After Decimation",
"In small amounts, with the rim masked"
],
"correct": 2,
"why": "Spherize pulls everything toward a ball. Masking keeps the rim in shape."
}
],
"diagram": "zd-deformation"
},
{
"id": "t143",
"title": "New layer and recording",
"group": "Layers",
"path": "Tool > Layers",
"what": "Records sculpting changes separately from the base shape.",
"steps": [
"At suitable subdivision level create layer",
"Sculpt while recording",
"Stop recording."
],
"settings": "Layer intensity controls contribution.",
"use": "Keep folds and seam details independently adjustable.",
"warning": "Topology changes can invalidate layers.",
"practice": {
"task": "Separate folds and seams.",
"steps": [
"Create a layer named folds and sculpt two folds",
"Turn off REC and create one named seams",
"Move each slider"
],
"check": [
"Each slider changes only its own detail",
"At 0 you see the clean base"
]
},
"quiz": [
{
"q": "You finished a fold layer and started on seams, but both ended up on one slider. What was missed?",
"answers": [
"Stopping the recording and creating a new layer",
"Storing a morph target",
"Dropping to level 1"
],
"correct": 0,
"why": "A layer keeps recording until you turn REC off. One layer per type of detail keeps them adjustable."
}
],
"diagram": "zd-layers"
},
{
"id": "t144",
"title": "Morph brush",
"group": "Morph Target",
"path": "Brush > Morph",
"what": "Restores local points toward the stored morph target.",
"steps": [
"StoreMT before detailing",
"Select Morph",
"Brush unwanted detail."
],
"settings": "Intensity controls restoration.",
"use": "Remove seams from an overlapping stamp.",
"warning": "Requires compatible stored point positions.",
"practice": {
"task": "Erase part of a detail.",
"steps": [
"StoreMT on a clean strip",
"Add a long stitch line",
"Use the Morph brush at half intensity on the middle"
],
"check": [
"The middle is clean or faded",
"The ends are untouched"
]
},
"quiz": [
{
"q": "You need to erase one bad section of a stitch line and keep the rest. Which setup works?",
"answers": [
"Smooth at full strength",
"A morph target stored before stitching, plus the Morph brush",
"Del Higher"
],
"correct": 1,
"why": "The Morph brush paints the stored surface back only where you stroke."
}
],
"diagram": "zd-morph-target"
},
{
"id": "t145",
"title": "NoiseMaker preview",
"group": "Surface",
"path": "Tool > Surface > Noise",
"what": "Displays procedural or image-based surface detail before committing.",
"steps": [
"Open Noise",
"Adjust scale and strength",
"Inspect model",
"Accept preview."
],
"settings": "UV mapping or 3D projection changes pattern behavior.",
"use": "Preview ripstop or Cordura texture.",
"warning": "Preview alone does not create sculpted polygons.",
"practice": {
"task": "Compare preview and applied noise.",
"steps": [
"Set a noise on two copies of a patch",
"Apply it on only one",
"Turn on PolyFrame and compare"
],
"check": [
"Points moved on only one copy",
"You can explain which one would export with noise"
]
},
"quiz": [
{
"q": "You see noise on the jacket, but the exported mesh is smooth. Why?",
"answers": [
"The noise was only a preview",
"The noise was too fine for the UVs",
"Export removes all layers"
],
"correct": 0,
"why": "Noise stays a surface effect until you press Apply To Mesh."
}
],
"diagram": "zd-surface"
},
{
"id": "t146",
"title": "Noise mask",
"group": "Surface",
"path": "Tool > Surface > Mask By Noise",
"what": "Converts surface noise into a mask for further editing.",
"steps": [
"Set noise",
"Generate mask",
"Inspect",
"Apply controlled sculpt or deformation."
],
"settings": "Noise contrast affects mask distribution.",
"use": "Create selective fabric wear detail.",
"warning": "Dense noise requires sufficient mesh resolution.",
"practice": {
"task": "Add uneven wear.",
"steps": [
"Set a noise with blotches of mixed size",
"Turn it into a mask",
"Apply a tiny Inflate or a color change"
],
"check": [
"The result is patchy, not regular",
"The effect is subtle at normal distance"
]
},
"quiz": [
{
"q": "What is a good use of Mask By Noise on cloth?",
"answers": [
"Protecting the hem exactly",
"Breaking up wear or pilling so it looks irregular",
"Marking pattern pieces"
],
"correct": 1,
"why": "It gives an organic, scattered mask that hand painting rarely matches."
}
],
"diagram": "zd-surface"
},
{
"id": "t147",
"title": "CollisionVolume",
"group": "Dynamics",
"path": "Tool > Dynamics",
"what": "Uses collision calculations to constrain simulated cloth.",
"steps": [
"Prepare collision objects",
"Enable collision",
"Recalculate when needed",
"Test simulation."
],
"settings": "Collision settings trade speed for accuracy.",
"use": "Drape a flap against a carrier.",
"warning": "Thin or fast-moving cloth can penetrate.",
"practice": {
"task": "Update a collider.",
"steps": [
"Drape a plane over a sphere with collision on",
"Move or reshape the sphere",
"Recalculate and simulate again"
],
"check": [
"The cloth rests on the new shape",
"You saw what the old volume did"
]
},
"quiz": [
{
"q": "You edited the body after setting up cloth collision, and the cloth now collides with the old shape. What do you do?",
"answers": [
"Lower the gravity",
"Divide the cloth",
"Recalculate the collision volume"
],
"correct": 2,
"why": "The collision shape is a stored copy. Update it after the body changes."
}
],
"diagram": "zd-dynamics"
},
{
"id": "t148",
"title": "Gravity",
"group": "Dynamics",
"path": "Tool > Dynamics",
"what": "Applies directional force during cloth simulation.",
"steps": [
"Orient model",
"Adjust gravity strength",
"Run short simulation."
],
"settings": "Gravity interacts with constraints and stiffness.",
"use": "Add natural sag to loose fabric.",
"warning": "Do not expect physically accurate MD fabric behavior.",
"practice": {
"task": "Hang a flag.",
"steps": [
"Mask the top edge of a dense plane so it is held",
"Simulate with normal gravity",
"Change the direction and try again"
],
"check": [
"The masked edge stayed fixed",
"The cloth fell toward the new direction"
]
},
"quiz": [
{
"q": "You want cloth to hang sideways, as if in wind. What do you change?",
"answers": [
"The draw size",
"The gravity direction",
"The document size"
],
"correct": 1,
"why": "Gravity has a direction as well as a strength."
}
],
"diagram": "zd-dynamics"
},
{
"id": "t149",
"title": "ClothMove",
"group": "Dynamics",
"path": "Brush > ClothMove",
"what": "Moves cloth using dynamic simulation behavior.",
"steps": [
"Prepare suitable topology",
"Enable collision if needed",
"Drag small regions."
],
"settings": "Simulation settings influence result.",
"use": "Adjust hanging fabric locally.",
"warning": "Dense meshes can be slow and unstable.",
"practice": {
"task": "Push folds into a sleeve.",
"steps": [
"Drop to a medium level",
"Use ClothMove from the cuff toward the elbow in short drags",
"Go up a level and clean up"
],
"check": [
"Folds stack up naturally at the elbow",
"It responded quickly enough to work with"
]
},
"quiz": [
{
"q": "ClothMove is slow and jittery on your sleeve. What do you try first?",
"answers": [
"Raise Draw Size to the maximum",
"Turn off symmetry display",
"Work at a lower subdivision level"
],
"correct": 2,
"why": "Simulation cost rises with point count. Form the big folds low, and detail them later."
}
],
"diagram": "zd-dynamics"
},
{
"id": "t150",
"title": "Boolean subtract mode",
"group": "Boolean",
"path": "Tool > SubTool",
"what": "Marks a SubTool as subtractive in Live Boolean preview.",
"steps": [
"Arrange cutter after target",
"Enable subtract icon",
"Enable Live Boolean."
],
"settings": "SubTool order and start groups affect result.",
"use": "Cut a buckle opening.",
"warning": "Preview is not final topology.",
"practice": {
"task": "Cut a slot, then break it on purpose.",
"steps": [
"Place a box cutter below a buckle and set it to subtract",
"Turn on Live Boolean",
"Move the cutter above the buckle and watch"
],
"check": [
"The slot appears in the right order",
"You saw it fail in the wrong order"
]
},
"quiz": [
{
"q": "Your subtractive cutter has no effect on the buckle above it in the list. What do you check?",
"answers": [
"List order, the subtract icon and Live Boolean itself",
"The cutter's material and UVs",
"The cutter's polypaint"
],
"correct": 0,
"why": "Booleans run down the list, so the cutter must come after what it cuts."
}
],
"diagram": "zd-boolean"
},
{
"id": "t151",
"title": "Make Boolean Mesh",
"group": "Boolean",
"path": "Tool > SubTool > Boolean",
"what": "Generates a new mesh from the current Boolean result.",
"steps": [
"Inspect preview",
"Run Make Boolean Mesh",
"Select resulting Tool."
],
"settings": "Output may need topology cleanup.",
"use": "Finalize hard-surface pouch hardware.",
"warning": "Original meshes remain; inspect new mesh before export.",
"practice": {
"task": "Commit a boolean.",
"steps": [
"Finish a Live Boolean buckle",
"Press Make Boolean Mesh and select the new Tool",
"Check the cut edges in PolyFrame"
],
"check": [
"The result is one real mesh",
"You can say what cleanup it needs"
]
},
"quiz": [
{
"q": "Where does the result of Make Boolean Mesh go?",
"answers": [
"Into the active SubTool, replacing it",
"To a file on disk",
"To a new Tool"
],
"correct": 2,
"why": "Your source meshes stay as they were. Pick the new Tool to keep working."
}
],
"diagram": "zd-boolean"
},
{
"id": "t152",
"title": "Morph UV",
"group": "UVs and maps",
"path": "Tool > UV Map > Morph UV",
"what": "Displays the mesh flattened into UV layout for inspection.",
"steps": [
"Use a mesh with UVs",
"Toggle Morph UV",
"Inspect seams",
"Toggle back."
],
"settings": "UVs must exist.",
"use": "Check flattened garment panels.",
"warning": "Not a general-purpose retopology transfer method.",
"practice": {
"task": "Inspect a UV layout in ZBrush.",
"steps": [
"Open a mesh with UVs",
"Press Morph UV and turn on PolyFrame",
"Look for overlaps, then switch back"
],
"check": [
"You can point to any overlap",
"The 3D shape came back"
]
},
"quiz": [
{
"q": "Morph UV shows two pattern pieces lying on top of each other. What does that mean?",
"answers": [
"Their UVs overlap",
"Their SubTools are merged",
"Their normals are flipped"
],
"correct": 0,
"why": "Overlapping islands share texture space. That is fine for mirrored parts, and bad for unique bakes."
}
],
"diagram": "zd-uvs-and-maps"
},
{
"id": "t153",
"title": "UV Map Size",
"group": "UVs and maps",
"path": "Tool > UV Map",
"what": "Sets intended map resolution for generated maps.",
"steps": [
"Choose map size before baking",
"Verify exported image dimensions."
],
"settings": "Larger maps require more memory.",
"use": "Prepare 2K or 4K game textures.",
"warning": "Resolution does not repair poor UVs.",
"practice": {
"task": "Compare map sizes.",
"steps": [
"Create the same normal map at 1024 and 4096",
"Export both",
"Zoom in on one seam"
],
"check": [
"You can see the difference on the seam",
"You chose the smallest size that holds up"
]
},
"quiz": [
{
"q": "Your baked normal map is blurry. The map is 512 and the UVs fill the square well. What do you change?",
"answers": [
"Raise it after exporting",
"Raise the UV map size before creating the map",
"Add a subdivision level to the base"
],
"correct": 1,
"why": "Size is fixed when the map is made. Enlarging a finished image adds no detail."
}
],
"diagram": "zd-uvs-and-maps"
},
{
"id": "t154",
"title": "Displacement Map",
"group": "UVs and maps",
"path": "Tool > Displacement Map",
"what": "Generates a height-based map from subdivision differences.",
"steps": [
"Select appropriate base subdivision",
"Configure map",
"Create and export."
],
"settings": "Midpoint, scale and bit depth matter in target renderer.",
"use": "Transfer high-poly seam height.",
"warning": "Requires matching UVs and correct interpretation.",
"practice": {
"task": "Create and check a displacement map.",
"steps": [
"Use a mesh with UVs and several levels",
"Go to the lowest level and create the map",
"Check its size and bit depth on export"
],
"check": [
"Flat areas are an even mid value",
"It is saved at more than 8 bits"
]
},
"quiz": [
{
"q": "What do you gain from a displacement map that a normal map cannot give?",
"answers": [
"A real change to the silhouette",
"Faster rendering",
"Sharper color"
],
"correct": 0,
"why": "Displacement moves the surface at render time. Normal maps only change how light behaves."
}
],
"diagram": "zd-uvs-and-maps"
},
{
"id": "t155",
"title": "Texture Map",
"group": "UVs and maps",
"path": "Tool > Texture Map",
"what": "Assigns an image to a UV-mapped mesh.",
"steps": [
"Import texture",
"Select it in Texture Map",
"Enable display."
],
"settings": "UV layout controls placement.",
"use": "Inspect camouflage alignment.",
"warning": "Texture is not the same as vertex PolyPaint.",
"practice": {
"task": "Test UVs with a checker.",
"steps": [
"Import a checkerboard image",
"Assign it in Texture Map",
"Look for stretched or uneven squares"
],
"check": [
"Squares are about the same size everywhere",
"You noted any stretched panels"
]
},
"quiz": [
{
"q": "You load an image in Texture Map, and it appears scrambled on the jacket. What do you suspect?",
"answers": [
"The jacket has too few polygons",
"The jacket's UVs do not match that image",
"Polypaint is turned on"
],
"correct": 1,
"why": "A texture is placed by UVs. An image made for another layout lands in the wrong places."
}
],
"diagram": "zd-uvs-and-maps"
},
{
"id": "t156",
"title": "New From Polypaint",
"group": "UVs and maps",
"path": "Tool > Texture Map",
"what": "Converts vertex color into a UV texture.",
"steps": [
"Ensure UVs",
"Set map size",
"Create texture from PolyPaint."
],
"settings": "Vertex density limits source detail.",
"use": "Export color IDs or painted fabric.",
"warning": "Low density produces blurred color detail.",
"practice": {
"task": "Turn paint into a texture.",
"steps": [
"Polypaint a sharp stripe on a dense mesh with UVs",
"Use New From Polypaint at 2K",
"Repeat from a lower subdivision level"
],
"check": [
"The dense version has a clean stripe",
"The low version is blurred"
]
},
"quiz": [
{
"q": "Your texture from polypaint is 4K but looks soft. What limits it?",
"answers": [
"The 4K map size",
"The number of SubTools",
"How many points the mesh had when you painted"
],
"correct": 2,
"why": "The color came from vertices. A larger image cannot add detail that was never painted."
}
],
"diagram": "zd-uvs-and-maps"
},
{
"id": "t157",
"title": "MatCap",
"group": "Rendering",
"path": "Material palette",
"what": "Uses a captured lighting and material appearance for viewport shading.",
"steps": [
"Choose neutral MatCap",
"Rotate model",
"Inspect form."
],
"settings": "Lighting is embedded in appearance.",
"use": "Read garment folds clearly.",
"warning": "Not a physically based game material.",
"practice": {
"task": "Check form without flattery.",
"steps": [
"Look at one sculpt in a neutral gray MatCap",
"Switch to a shiny one, then a flat one",
"List flaws you only see in one of them"
],
"check": [
"You found at least one hidden flaw",
"You picked a default material for sculpting"
]
},
"quiz": [
{
"q": "You love your jacket in a shiny red MatCap. Why might it disappoint in the game engine?",
"answers": [
"MatCaps lower the polygon count",
"The MatCap's light and shine are not part of your model",
"MatCaps flip normals"
],
"correct": 1,
"why": "A MatCap is a lighting trick for the viewport. Engine materials are built from texture maps."
}
],
"diagram": "zd-rendering"
},
{
"id": "t158",
"title": "BPR",
"group": "Rendering",
"path": "Render > BPR RenderPass",
"what": "Produces a rendered image with configured passes.",
"steps": [
"Set view and materials",
"Render",
"Inspect available passes."
],
"settings": "Shadow and AO settings affect presentation.",
"use": "Create asset review images.",
"warning": "Do not confuse viewport material with exported textures.",
"practice": {
"task": "Make a small presentation image.",
"steps": [
"Set a view, a material and one light",
"Run a BPR with shadows on",
"Export the shaded image and the shadow pass"
],
"check": [
"You have two images of the same view",
"The silhouette reads clearly"
]
},
"quiz": [
{
"q": "After a BPR render, where do the shadow, depth and AO images come from?",
"answers": [
"The Texture palette",
"The UV map settings",
"The BPR RenderPass outputs"
],
"correct": 2,
"why": "BPR can output separate passes, which you combine in an image editor."
}
],
"diagram": "zd-rendering"
},
{
"id": "t159",
"title": "HD Geometry",
"group": "Advanced",
"path": "Tool > HD Geometry",
"what": "Allows working on portions of extremely dense sculpt detail.",
"steps": [
"Save backup",
"Enable HD subdivision",
"Inspect regions."
],
"settings": "HD workflow differs from ordinary subdivision.",
"use": "Very dense fabric microdetail when needed.",
"warning": "Export and baking workflows have special limitations.",
"practice": {
"task": "Decide if you need HD.",
"steps": [
"Note your mesh's polygon count at its highest normal level",
"Add HD to a copy and sculpt pores in one region",
"Leave HD and compare"
],
"check": [
"You saw how the region is limited",
"You can say if normal levels were enough"
]
},
"quiz": [
{
"q": "What makes HD Geometry different from another normal Divide?",
"answers": [
"You see and sculpt only a small region at the extra density",
"It lowers memory use by deleting levels",
"It works without a subdivided mesh"
],
"correct": 0,
"why": "It allows huge totals by loading one area at a time. Most export paths need extra care."
}
],
"diagram": "zd-advanced"
},
{
"id": "t160",
"title": "ArrayMesh transforms",
"group": "Advanced",
"path": "Tool > ArrayMesh",
"what": "Repeats a source mesh using transformation stages.",
"steps": [
"Enable ArrayMesh",
"Set repeat",
"Adjust offset",
"Inspect."
],
"settings": "Repeat and transform values control pattern.",
"use": "Prototype repeated webbing elements.",
"warning": "Convert only when necessary to avoid excessive geometry.",
"practice": {
"task": "Build webbing loops.",
"steps": [
"Make one low-poly loop",
"Turn on ArrayMesh, set the repeat to 8 and adjust the offset",
"Change the source loop"
],
"check": [
"All eight update with the source",
"The spacing is even"
]
},
"quiz": [
{
"q": "You want belt holes 2 cm apart along a strap. Which ArrayMesh values matter most?",
"answers": [
"Scale and rotation",
"Material and color",
"Repeat count and offset"
],
"correct": 2,
"why": "Offset sets the total or per-step distance, depending on the mode, and repeat sets how many."
}
],
"diagram": "zd-advanced"
},
{
"id": "t161",
"title": "FiberMesh preview",
"group": "Advanced",
"path": "Tool > FiberMesh",
"what": "Generates strand geometry from masked areas.",
"steps": [
"Mask region",
"Preview fibers",
"Adjust length and density",
"Accept."
],
"settings": "Density and profile affect polygon cost.",
"use": "Add selected fuzzy edge fibers.",
"warning": "Not appropriate for all game-ready cloth surfaces.",
"practice": {
"task": "Fray one edge.",
"steps": [
"Mask only a thin strip along a torn hem",
"Preview, then lower the count and length",
"Accept it as a separate SubTool"
],
"check": [
"Fibers grow only from the strip",
"It looks like fraying, not fur"
]
},
"quiz": [
{
"q": "You mask a cuff and preview fibers, but they grow everywhere. What went wrong?",
"answers": [
"The mask did not define the region you thought",
"The fibers were too long",
"The mesh had too many levels"
],
"correct": 0,
"why": "FiberMesh reads the mask. Check for a leftover mask, or an inverted one, before previewing."
}
],
"diagram": "zd-advanced"
},
{
"id": "t162",
"title": "Multi Map Exporter",
"group": "Plugins",
"path": "ZPlugin > Multi Map Exporter",
"what": "Automates export of selected maps across compatible SubTools.",
"steps": [
"Choose map types and resolution",
"Verify UVs",
"Export to folder."
],
"settings": "Map settings must match the target renderer.",
"use": "Batch export garment maps.",
"warning": "Inspect results rather than assuming every map is valid.",
"practice": {
"task": "Set up a repeatable export.",
"steps": [
"Pick two SubTools with UVs",
"Turn on only normal and displacement, at 2048",
"Export, then test one map in your engine or Maya"
],
"check": [
"File names tell you what each one is",
"The normals light correctly"
]
},
"quiz": [
{
"q": "Multi Map Exporter gives correct maps, but the normals look wrong in your engine. What do you check?",
"answers": [
"The number of SubTools",
"The green channel (flip G) setting",
"The file's folder"
],
"correct": 1,
"why": "Engines disagree on green direction. Set it once in the exporter, then save the settings."
}
],
"diagram": "zd-plugins"
},
{
"id": "t163",
"title": "Scale Master",
"group": "Plugins",
"path": "ZPlugin > Scale Master",
"what": "Helps establish and manage real-world model scale.",
"steps": [
"Set a known reference dimension",
"Verify units",
"Use consistent export settings."
],
"settings": "Scale depends on import/export conventions.",
"use": "Keep pocket and garment dimensions consistent.",
"warning": "Check round-trip scale in Maya.",
"practice": {
"task": "Do a round trip at real size.",
"steps": [
"Find the real height of your character",
"Set it with Scale Master",
"Export, measure in Maya, and re-import"
],
"check": [
"Maya shows the height you set",
"It lines up with the original on return"
]
},
"quiz": [
{
"q": "Your jacket imports into Maya 100 times too small. What is the lasting fix?",
"answers": [
"Agree on one unit and set the scale before exporting",
"Scale it by eye in Maya every time",
"Subdivide it before export"
],
"correct": 0,
"why": "Matching units both ways also keeps thickness, bakes and simulation correct."
}
],
"diagram": "zd-plugins"
},
{
"id": "t164",
"title": "Transpose Master",
"group": "Plugins",
"path": "ZPlugin > Transpose Master",
"what": "Creates a combined temporary mesh for posing multiple SubTools.",
"steps": [
"Create TPoseMesh",
"Pose",
"Transfer back using TPose > SubT."
],
"settings": "Maintain point correspondence during posing.",
"use": "Check assembled clothing deformation.",
"warning": "Do not change topology on temporary pose mesh.",
"practice": {
"task": "Pose a dressed figure.",
"steps": [
"Start with a Tool of three or more SubTools",
"Create the TPose mesh, mask the arm and rotate it",
"Press TPose > SubT"
],
"check": [
"Every SubTool follows the pose",
"Fine detail is still on the high levels"
]
},
"quiz": [
{
"q": "You pose with Transpose Master, then ZRemesh the temporary mesh to fix the elbow. What breaks?",
"answers": [
"The materials are lost",
"The pose can no longer transfer back to your SubTools",
"The original SubTools are deleted"
],
"correct": 1,
"why": "Transfer relies on the same points in the same order. Only move them."
}
],
"diagram": "zd-plugins"
},
{
"id": "t165",
"title": "Save and store configuration",
"group": "Interface",
"path": "Preferences > Config",
"what": "Stores custom interface configuration.",
"steps": [
"Enable Customize",
"Arrange controls",
"Disable customization",
"Store Config",
"Save backup."
],
"settings": "Config and hotkeys have separate saving options.",
"use": "Preserve a clothing-specific UI.",
"warning": "Keep an external backup before resetting preferences.",
"practice": {
"task": "Back up your interface.",
"steps": [
"Make one small layout change",
"Store the config, then save the UI to a named file",
"Restart ZBrush"
],
"check": [
"Your change is still there",
"You have a file to restore from"
]
},
"quiz": [
{
"q": "What does Store Config change?",
"answers": [
"The active project file",
"The active brush preset",
"The layout ZBrush starts with"
],
"correct": 2,
"why": "It saves the current interface as your default. Save a UI file as well, as a backup."
}
],
"diagram": "zd-interface"
},
{
"id": "t166",
"title": "Custom hotkeys",
"group": "Interface",
"path": "Preferences > Hotkeys",
"what": "Assigns keyboard shortcuts to supported controls.",
"steps": [
"Ctrl+Alt-click control",
"Press desired key",
"Store hotkeys."
],
"settings": "Existing assignments may conflict.",
"use": "Create Artist 22R Pro workflow shortcuts.",
"warning": "Avoid overriding essential navigation keys.",
"practice": {
"task": "Assign three hotkeys you will use.",
"steps": [
"List three buttons you press most",
"Assign keys that are not already in use",
"Store them and restart"
],
"check": [
"All three work after the restart",
"No standard shortcut was lost"
]
},
"quiz": [
{
"q": "How do you start assigning a hotkey to a button?",
"answers": [
"Right-click the button and choose Hotkey",
"Ctrl+Alt-click the button, then press the keys",
"Hold Tab and click the button"
],
"correct": 1,
"why": "After that prompt, press your combination. Then store hotkeys so it survives a restart."
}
],
"diagram": "zd-interface"
},
{
"id": "t167",
"title": "Project vs Tool",
"group": "Interface",
"path": "File > Save As / Tool > Save As",
"what": "Distinguishes project files from individual Tool files.",
"steps": [
"Save a ZPR for project state",
"Save ZTL for reusable tool",
"Reopen copies."
],
"settings": "ZPR and ZTL contain different scope.",
"use": "Archive garment work at major milestones.",
"warning": "Do not treat a document image as a mesh backup.",
"practice": {
"task": "Learn what each save keeps.",
"steps": [
"Save the same work as a ZPR and as a ZTL",
"Restart and open each one",
"Write down what came back"
],
"check": [
"You know which one brought back everything",
"Neither file is a ZBR document"
]
},
"quiz": [
{
"q": "You want to keep your scene exactly as it is, all Tools included. What do you save?",
"answers": [
"A Tool, ZTL",
"A document, ZBR",
"A project, ZPR"
],
"correct": 2,
"why": "ZPR holds the project. ZTL holds one Tool with its SubTools. A document stores the 2.5D canvas image."
}
],
"diagram": "zd-interface"
},
{
"id": "t168",
"title": "Perspective",
"group": "Interface",
"path": "Draw > Perspective",
"what": "Toggles perspective projection of the model.",
"steps": [
"Compare perspective and orthographic views",
"Adjust angle of view if needed."
],
"settings": "Perspective changes apparent proportions, not geometry.",
"use": "Inspect pattern symmetry in orthographic view.",
"warning": "Do not judge dimensions from perspective screenshots.",
"practice": {
"task": "Check proportions fairly.",
"steps": [
"Look at a head or jacket with Perspective off",
"Turn it on and try two field of view values",
"Match one to a reference photo"
],
"check": [
"You can describe what changes",
"You did not edit the mesh to fix a camera effect"
]
},
"quiz": [
{
"q": "A face looks wide in ZBrush and narrow in Maya. What do you compare first?",
"answers": [
"Perspective and focal length in both views",
"Polygon count in both",
"The SubTool order"
],
"correct": 0,
"why": "Different camera settings change apparent proportions, although the mesh is the same."
}
],
"diagram": "zd-interface"
},
{
"id": "t169",
"title": "PolyFrame",
"group": "Interface",
"path": "Transform > PolyF",
"what": "Displays polygon edges and polygroup colors.",
"steps": [
"Toggle Shift+F",
"Inspect topology",
"Toggle off for sculpt review."
],
"settings": "Display depends on mesh and group colors.",
"use": "Find stretched edges and accidental groups.",
"warning": "PolyFrame does not alter topology.",
"practice": {
"task": "Read a wireframe.",
"steps": [
"Turn PolyFrame on for three SubTools",
"Find one pole, one triangle and one group border",
"Decide which part has the worst flow"
],
"check": [
"You found all three",
"You can explain your choice"
]
},
"quiz": [
{
"q": "What does Shift+F tell you that a rendered view cannot?",
"answers": [
"Where light falls",
"Which SubTools overlap",
"Where edges flow and where polygroups begin and end"
],
"correct": 2,
"why": "PolyFrame shows topology and groups. Check it before remeshing, splitting or creasing."
}
],
"diagram": "zd-interface"
},
{
"id": "t170",
"title": "Local symmetry",
"group": "Interface",
"path": "Transform > L.Sym",
"what": "Uses local rather than global symmetry reference where supported.",
"steps": [
"Enable symmetry",
"Compare local symmetry on a displaced mesh."
],
"settings": "Axis and pivot affect results.",
"use": "Sculpt paired local pocket features.",
"warning": "Verify symmetry on asymmetrical garments.",
"practice": {
"task": "Sculpt an off-center part evenly.",
"steps": [
"Move a buckle away from the world center",
"Turn on X symmetry and try a stroke",
"Turn on Local Symmetry and try again"
],
"check": [
"The second stroke mirrors across the buckle",
"You turned it off when finished"
]
},
"quiz": [
{
"q": "You turn on X symmetry for a sleeve that sits off to one side, and strokes appear in empty space. What helps?",
"answers": [
"Local Symmetry",
"Perspective",
"Radial count"
],
"correct": 0,
"why": "Local symmetry uses the SubTool's own center, not the world center."
}
],
"diagram": "zd-interface"
},
{
"id": "t171",
"title": "LightBox",
"group": "Interface",
"path": "LightBox",
"what": "Browses available projects, tools, brushes and other resources.",
"steps": [
"Open LightBox",
"Select category",
"Load desired resource."
],
"settings": "Loading a project can replace current state.",
"use": "Find stored custom brushes.",
"warning": "Save current work before loading projects.",
"practice": {
"task": "Browse safely.",
"steps": [
"Save your project",
"Open LightBox and load a brush, then a material",
"Hide LightBox with the comma key"
],
"check": [
"Your model is unchanged",
"You can find brushes and projects quickly"
]
},
"quiz": [
{
"q": "You double-click a sample project in LightBox. What can happen to your work?",
"answers": [
"It merges with the sample",
"It can be replaced by the loaded project",
"It is saved automatically"
],
"correct": 1,
"why": "Opening a project replaces the current session. Save first."
}
],
"diagram": "zd-interface"
},
{
"id": "t172",
"title": "Document canvas",
"group": "Interface",
"path": "Document palette",
"what": "Controls the pixol canvas rather than mesh topology.",
"steps": [
"Adjust document dimensions",
"Inspect view",
"Save project separately."
],
"settings": "Document size affects canvas layout.",
"use": "Fit workspace to tablet display.",
"warning": "Resizing document does not resize mesh.",
"practice": {
"task": "Separate canvas from mesh.",
"steps": [
"Note the active polygon count",
"Resize the document and check it again",
"Redraw your Tool in Edit mode if needed"
],
"check": [
"The count is the same",
"You can get back to a clean view"
]
},
"quiz": [
{
"q": "You double the document size. What happens to your sculpt's polygon count?",
"answers": [
"Nothing",
"It doubles",
"It quadruples"
],
"correct": 0,
"why": "The document is the canvas image. Your mesh is separate from it."
}
],
"diagram": "zd-interface"
},
{
"id": "t173",
"title": "Color and MRGB",
"group": "Interface",
"path": "Color palette / top shelf",
"what": "Controls active color and whether brush applies material, RGB or both.",
"steps": [
"Choose color",
"Enable RGB or MRGB as appropriate",
"Disable ZAdd for paint-only."
],
"settings": "RGB intensity controls paint strength.",
"use": "Paint material IDs without sculpting.",
"warning": "MRGB can overwrite material assignments.",
"practice": {
"task": "Paint without side effects.",
"steps": [
"Fill a patch with one material and white",
"Paint one stripe with Rgb and another with Mrgb, using another material",
"Switch materials and compare"
],
"check": [
"Only the Mrgb stripe kept its own material",
"Zadd was off, so nothing was sculpted"
]
},
"quiz": [
{
"q": "You paint a red stripe, and the jacket's material changes as well. What was on?",
"answers": [
"Rgb",
"Mrgb",
"Zadd"
],
"correct": 1,
"why": "Mrgb writes material and color together. Use Rgb for color only."
}
],
"diagram": "zd-interface"
},
{
"id": "t174",
"title": "Texture import",
"group": "Interface",
"path": "Texture > Import",
"what": "Loads image resources for painting or mapping.",
"steps": [
"Import image",
"Select texture",
"Assign to mesh or brush as needed."
],
"settings": "Image orientation and UV convention matter.",
"use": "Use camouflage reference texture.",
"warning": "An imported texture is not automatically assigned.",
"practice": {
"task": "Bring in an image and use it.",
"steps": [
"Import a small image into the Texture palette",
"Assign it to a mesh that has UVs",
"Turn it off and use it as an alpha instead"
],
"check": [
"You used one image in two ways",
"You know where each is set"
]
},
"quiz": [
{
"q": "You import a texture, but nothing changes on the model. Why?",
"answers": [
"It needs more polygons",
"It must be saved as a ZPR",
"It is in the palette but not assigned yet"
],
"correct": 2,
"why": "Import only loads the image. Select it in Texture Map, or give it to a brush."
}
],
"diagram": "zd-interface"
},
{
"id": "t175",
"title": "Transform symmetry",
"group": "Interface",
"path": "Transform > Activate Symmetry",
"what": "Mirrors compatible sculpting actions around selected axes.",
"steps": [
"Enable X symmetry",
"Test stroke",
"Disable for unique folds."
],
"settings": "Radial symmetry repeats strokes around axis.",
"use": "Build balanced garment components.",
"warning": "Asymmetric mesh positions can produce unexpected results.",
"practice": {
"task": "Break the symmetry.",
"steps": [
"Block a torso with X symmetry on",
"Turn it off and add folds on one side",
"Add different folds on the other"
],
"check": [
"Large forms still match",
"No fold is mirrored"
]
},
"quiz": [
{
"q": "When should you turn off X symmetry on a jacket?",
"answers": [
"Before blocking the overall shape",
"Before sculpting folds",
"Before placing both sleeves"
],
"correct": 1,
"why": "Matching folds on both sides look artificial. Block with symmetry, detail without it."
}
],
"diagram": "zd-interface"
},
{
"id": "t176",
"title": "Picker",
"group": "Interface",
"path": "Picker palette",
"what": "Controls how brush samples orientation and other painting attributes.",
"steps": [
"Test orientation settings on curved surface",
"Compare stroke behavior."
],
"settings": "Behavior depends on brush and mode.",
"use": "Keep stamps aligned to local fabric surface.",
"warning": "Avoid changing global settings without recording defaults.",
"practice": {
"task": "Feel what the Picker does.",
"steps": [
"Note the current settings",
"Change Once Ori to Cont Ori, or the other way, and stroke over a curved area",
"Restore the original"
],
"check": [
"You felt a change in direction",
"The settings are back as they were"
]
},
"quiz": [
{
"q": "Why should you write down the Picker settings before you experiment?",
"answers": [
"They are lost on every stroke",
"They delete polygroups",
"They change how many brushes read the surface, and are easy to forget"
],
"correct": 2,
"why": "Picker options affect the brush's sense of direction and depth, so later strokes can feel wrong."
}
],
"diagram": "zd-interface"
},
{
"id": "t177",
"title": "Light controls",
"group": "Interface",
"path": "Light palette",
"what": "Controls scene lights used by compatible materials and rendering.",
"steps": [
"Choose light",
"Adjust direction and intensity",
"Render test."
],
"settings": "MatCaps do not respond like standard materials.",
"use": "Reveal shallow seam relief with grazing light.",
"warning": "Lighting cannot fix incorrect geometry.",
"practice": {
"task": "Light a fold.",
"steps": [
"Give your sculpt a standard material",
"Set one light low from the side",
"Compare with light from the front"
],
"check": [
"Side light shows the depth of the fold",
"You can name the material type you used"
]
},
"quiz": [
{
"q": "You move the light, but your model's shading does not change. Why?",
"answers": [
"It uses a MatCap",
"Perspective is off",
"It has no UVs"
],
"correct": 0,
"why": "MatCaps carry their own baked lighting. Use a standard material to see scene lights."
}
],
"diagram": "zd-interface"
},
{
"id": "t178",
"title": "Stencil",
"group": "Interface",
"path": "Stencil palette",
"what": "Uses an image-derived stencil to constrain painting or sculpting.",
"steps": [
"Create or load stencil",
"Position it",
"Sculpt through it."
],
"settings": "Transform controls affect stencil placement.",
"use": "Apply patterned reinforcement detail.",
"warning": "Check stencil is disabled afterward.",
"practice": {
"task": "Sculpt through a stencil.",
"steps": [
"Turn a simple alpha into a stencil",
"Position it over a sleeve and sculpt through it",
"Turn the stencil off"
],
"check": [
"The pattern appears where you placed it",
"Brushes act normally afterwards"
]
},
"quiz": [
{
"q": "Your brush suddenly works only in odd patches. You used a stencil earlier. What do you check?",
"answers": [
"Whether the mesh has UVs",
"Whether LazyMouse is on",
"Whether the stencil is still on"
],
"correct": 2,
"why": "An active stencil blocks strokes wherever its image does."
}
],
"diagram": "zd-interface"
},
{
"id": "t179",
"title": "Movie recording",
"group": "Interface",
"path": "Movie palette",
"what": "Records viewport activity or creates presentation movies.",
"steps": [
"Set recording options",
"Record a short test",
"Export."
],
"settings": "Resolution and recording mode affect output.",
"use": "Document a garment sculpt process.",
"warning": "Not a replacement for saving editable project files.",
"practice": {
"task": "Record a turntable.",
"steps": [
"Frame your model in a neutral material",
"Record a short turntable",
"Watch it once with the outline in mind"
],
"check": [
"You found one angle to improve",
"You saved the project as well as the movie"
]
},
"quiz": [
{
"q": "What does a turntable movie show better than one render?",
"answers": [
"The silhouette from every side",
"The polygon count",
"The UV layout"
],
"correct": 0,
"why": "Reviewers spot weak shapes while the model turns."
}
],
"diagram": "zd-interface"
},
{
"id": "t180",
"title": "Macro",
"group": "Interface",
"path": "Macro palette",
"what": "Records and replays supported sequences of ZBrush actions.",
"steps": [
"Record simple sequence",
"Save macro",
"Test on disposable mesh."
],
"settings": "Macros can depend on current UI state.",
"use": "Automate repetitive setup steps.",
"warning": "Avoid destructive macros without checks.",
"practice": {
"task": "Record a useful macro.",
"steps": [
"Pick a safe series, such as Duplicate, then rename or hide",
"Record it on a test Tool",
"Run it on another Tool"
],
"check": [
"It works on both",
"You noted what must be selected first"
]
},
"quiz": [
{
"q": "Your macro works today but fails tomorrow. What is a common cause?",
"answers": [
"Macros expire after a day",
"A button it needs was not available in that state",
"The project name changed"
],
"correct": 1,
"why": "A macro replays button presses. If a button is disabled or hidden, the step fails."
}
],
"diagram": "zd-interface"
},
{
"id": "t181",
"title": "ZScript",
"group": "Interface",
"path": "ZScript palette",
"what": "Provides access to ZBrush scripting and tutorial automation.",
"steps": [
"Load a trusted script",
"Inspect behavior on test project."
],
"settings": "Script compatibility varies by version.",
"use": "Automate repetitive asset preparation.",
"warning": "Do not run untrusted scripts on production work.",
"practice": {
"task": "Try a script safely.",
"steps": [
"Save and close your real work",
"Open a new project with a simple Tool",
"Load a script from ZBrush's own folders and run it"
],
"check": [
"You know what it changed",
"Your real project was never open"
]
},
"quiz": [
{
"q": "You download a ZScript from a forum. What is sensible?",
"answers": [
"Try it on a copy, after checking where it comes from",
"Run it on your main project to test it properly",
"Rename it to ZPR first"
],
"correct": 0,
"why": "Scripts can press any button, delete included. Use trusted sources and a spare project."
}
],
"diagram": "zd-interface"
},
{
"id": "t182",
"title": "Preferences tablet",
"group": "Interface",
"path": "Preferences > Tablet",
"what": "Controls supported tablet input behavior.",
"steps": [
"Test pressure and pen response",
"Compare driver settings",
"Store config."
],
"settings": "Driver and OS settings affect pressure.",
"use": "Tune Artist 22R Pro sculpting.",
"warning": "Avoid changing multiple input settings at once.",
"practice": {
"task": "Test your pen.",
"steps": [
"Draw one stroke from light to heavy",
"Turn pen pressure off and on in Preferences > Tablet and repeat",
"Adjust the driver's curve if needed"
],
"check": [
"You see a clear taper",
"You noted your settings"
]
},
"quiz": [
{
"q": "Your strokes come out at full strength however lightly you press. Where do you look first?",
"answers": [
"Focal Shift and alpha",
"Pen pressure in ZBrush and in the tablet driver",
"Subdivision level"
],
"correct": 1,
"why": "Pressure has to work in both places. A driver update often resets it."
}
],
"diagram": "zd-interface"
},
{
"id": "t183",
"title": "Edit mode",
"group": "Interface",
"path": "Transform > Edit",
"what": "Makes a drawn 3D Tool editable in the canvas.",
"steps": [
"Select Tool",
"Draw once",
"Press T",
"Rotate to confirm 3D editing."
],
"settings": "Leaving Edit can drop a pixol representation.",
"use": "Start a garment sculpt session.",
"warning": "Multiple drawn copies on canvas are not SubTools.",
"practice": {
"task": "Get out of the classic beginner trap.",
"steps": [
"Turn off Edit and drag several copies on purpose",
"Press Ctrl+N to clear them",
"Draw one, press T, and rotate it"
],
"check": [
"One model is left and it rotates",
"You can do it in under ten seconds"
]
},
"quiz": [
{
"q": "You drag on the canvas and copies of your jacket keep appearing. What do you do?",
"answers": [
"Press Delete in the SubTool menu",
"Turn on Solo",
"Clear the canvas, draw it once, then press T"
],
"correct": 2,
"why": "Outside Edit mode, each drag stamps another copy. Ctrl+N clears the canvas, and T enters Edit mode."
}
],
"diagram": "zd-interface"
}
],
"diagrams": [
{
"id": "zd-subtools",
"title": "Separate objects",
"viewBox": "0 0 350 145",
"svg": "<path class=\"ln\" d=\"M25 25H145V115H25Z M95 55H165V95H95Z M195 70H220 M235 25H325V65H235Z M235 85H300V120H235Z\"/>",
"caption": "Shell and pocket may overlap visually but remain independently editable."
},
{
"id": "zd-geometry",
"title": "Topology and subdivision",
"viewBox": "0 0 350 145",
"svg": "<path class=\"ln\" d=\"M20 25H145V120H20Z M20 72H145 M82 25V120 M205 25H330V120H205Z M205 49H330 M205 73H330 M205 97H330 M236 25V120 M267 25V120 M298 25V120\"/>",
"caption": "A coarse quad grid subdivides into smaller quads; remeshing replaces connectivity."
},
{
"id": "zd-polygroups",
"title": "Group boundaries",
"viewBox": "0 0 350 145",
"svg": "<path class=\"ln\" d=\"M30 25H320V120H30Z M175 25V120 M30 72H320 M100 25V120 M245 25V120\"/>",
"caption": "The center boundary separates polygon groups, not necessarily separate objects."
},
{
"id": "zd-masking",
"title": "Protected versus editable",
"viewBox": "0 0 350 145",
"svg": "<path class=\"ln\" d=\"M30 30H320V120H30Z M175 30V120 M30 30L175 120 M30 60L125 120 M80 30L175 95 M235 100V48 M225 60L235 48L245 60\"/>",
"caption": "Hatched vertices resist editing; the unmasked side can move."
},
{
"id": "zd-visibility",
"title": "Isolating a region",
"viewBox": "0 0 350 145",
"svg": "<path class=\"ln\" d=\"M155 30H320V120H155Z M210 30V120 M265 30V120 M155 75H320 M25 30H40 M25 30V45 M25 105V120H40 M140 30H155\"/>",
"caption": "Hidden geometry still exists. Isolation is not deletion."
},
{
"id": "zd-deformation",
"title": "Shape transformation",
"viewBox": "0 0 350 145",
"svg": "<path class=\"ln\" d=\"M30 35H130V110H30Z M220 35Q280 15 320 35L300 110H240Z M165 72H200\"/>",
"caption": "Deformers change vertex positions; check the active axis, mask and pivot."
},
{
"id": "zd-brushes",
"title": "Brush influence",
"viewBox": "0 0 350 145",
"svg": "<path class=\"ln\" d=\"M20 105H330 M20 105Q100 105 145 65Q175 35 205 65Q250 105 330 105 M175 10V43 M165 33L175 43L185 33\"/>",
"caption": "Radius determines coverage; intensity and falloff control how strongly vertices move."
},
{
"id": "zd-stroke",
"title": "Stroke sampling",
"viewBox": "0 0 350 145",
"svg": "<path class=\"ln\" d=\"M25 115Q100 25 175 100T325 65 M25 95l4 -4 M55 65l4 -4 M85 51l4 -4 M115 53l4 -4 M145 65l4 -4 M175 80l4 -4 M205 85l4 -4 M235 75l4 -4 M265 60l4 -4 M295 48l4 -4\"/>",
"caption": "Spacing affects repeated impressions. LazyMouse stabilizes the drawn path."
},
{
"id": "zd-alpha",
"title": "Height profile",
"viewBox": "0 0 350 145",
"svg": "<path class=\"ln\" d=\"M30 20H130V120H30Z M80 35A35 35 0 1 0 80 105A35 35 0 1 0 80 35 M180 110H210Q235 110 240 50H280Q285 110 310 110H330\"/>",
"caption": "Grayscale values modulate the brush; neutral midpoint depends on alpha settings."
},
{
"id": "zd-zmodeler",
"title": "Points, edges and faces",
"viewBox": "0 0 350 145",
"svg": "<path class=\"ln\" d=\"M35 25H315V120H35Z M175 25V120 M35 72H315 M175 66A6 6 0 1 0 175 78A6 6 0 1 0 175 66\"/>",
"caption": "Hover over a point, edge or polygon to choose its corresponding operation and target."
},
{
"id": "zd-gizmo",
"title": "Pivot and axes",
"viewBox": "0 0 350 145",
"svg": "<path class=\"ln\" d=\"M65 35H220V125H65Z M145 80H300L288 70 M300 80L288 90 M145 80V10L135 22 M145 10L155 22\"/>",
"caption": "The pivot and axis orientation determine the transformation center and direction."
},
{
"id": "zd-layers",
"title": "Non-destructive detail",
"viewBox": "0 0 350 145",
"svg": "<path class=\"ln\" d=\"M30 100H320 M30 75Q75 75 90 60T150 75T210 60T270 75H320 M30 45Q75 45 90 15T150 45T210 15T270 45H320\"/>",
"caption": "Layer intensity scales recorded changes; topology must remain compatible."
},
{
"id": "zd-morph-target",
"title": "Stored vertex positions",
"viewBox": "0 0 350 145",
"svg": "<path class=\"ln\" d=\"M25 100H325 M25 100Q100 100 150 45Q175 20 200 45Q250 100 325 100 M175 45V90\"/>",
"caption": "The Morph brush can restore selected areas toward stored positions."
},
{
"id": "zd-surface",
"title": "Fabric microrelief",
"viewBox": "0 0 350 145",
"svg": "<path class=\"ln\" d=\"M20 95H330 M20 80q7 -25 14 0q7 -25 14 0q7 -25 14 0q7 -25 14 0q7 -25 14 0q7 -25 14 0q7 -25 14 0q7 -25 14 0q7 -25 14 0q7 -25 14 0q7 -25 14 0q7 -25 14 0q7 -25 14 0q7 -25 14 0q7 -25 14 0q7 -25 14 0q7 -25 14 0q7 -25 14 0q7 -25 14 0q7 -25 14 0q7 -25 14 0q7 -25 14 0\"/>",
"caption": "Noise preview is not necessarily geometry. Apply only when mesh density supports the detail."
},
{
"id": "zd-dynamics",
"title": "Collision and drape",
"viewBox": "0 0 350 145",
"svg": "<path class=\"ln\" d=\"M175 47A43 43 0 1 0 175 133A43 43 0 1 0 175 47 M25 115Q75 115 120 60Q175 10 230 60Q275 115 325 115 M75 10V45 M275 10V45\"/>",
"caption": "Cloth moves under forces and wraps around collision geometry; inspect intersections."
},
{
"id": "zd-boolean",
"title": "Subtracting volume",
"viewBox": "0 0 350 145",
"svg": "<path class=\"ln\" d=\"M25 30H135V120H25Z M110 45A30 30 0 1 0 110 105A30 30 0 1 0 110 45 M155 75H195 M215 30H325V48A30 30 0 0 0 325 108V120H215Z\"/>",
"caption": "A subtractive operand removes overlapping volume in the evaluated result."
},
{
"id": "zd-uvs-and-maps",
"title": "Flattened islands",
"viewBox": "0 0 350 145",
"svg": "<path class=\"ln\" d=\"M25 35L70 15L115 35L130 120H10Z M70 15V120 M18 75H122 M190 25H245V120H190Z M260 25H315V120H260Z\"/>",
"caption": "UV islands map the 3D surface to 2D coordinates; avoid overlap unless intentional."
},
{
"id": "zd-rendering",
"title": "Light and form",
"viewBox": "0 0 350 145",
"svg": "<path class=\"ln\" d=\"M175 25A50 50 0 1 0 175 125A50 50 0 1 0 175 25 M50 20L125 48 M50 40L125 68 M50 60L125 88 M225 95Q275 100 325 125\"/>",
"caption": "Lighting changes appearance, not geometry. Use multiple angles to assess silhouette."
},
{
"id": "zd-advanced",
"title": "Repeated components",
"viewBox": "0 0 350 145",
"svg": "<path class=\"ln\" d=\"M20 45H330V110H20Z M32 54h26v46h-26Z M80 54h26v46h-26Z M128 54h26v46h-26Z M176 54h26v46h-26Z M224 54h26v46h-26Z M272 54h26v46h-26Z\"/>",
"caption": "Instances and repeated geometry can build regular webbing or hardware; check conversion before export."
},
{
"id": "zd-plugins",
"title": "Production conversion",
"viewBox": "0 0 350 145",
"svg": "<path class=\"ln\" d=\"M25 25H140V120H25Z M25 25L140 120 M25 120L140 25 M25 72H140 M82 25V120 M175 72H205 M225 25H325V120H225Z M225 25L325 120\"/>",
"caption": "Production plugins automate specialized tasks; preserve a source mesh before destructive conversion."
},
{
"id": "zd-interface",
"title": "Workspace anatomy",
"viewBox": "0 0 350 145",
"svg": "<path class=\"ln\" d=\"M20 15H330V125H20Z M25 20H325V35H25Z M25 40H70V120H25Z M275 40H325V120H275Z M170 48A32 32 0 1 0 170 112A32 32 0 1 0 170 48\"/>",
"caption": "Menu bar, canvas and side palettes are distinct. Customize controls without obscuring the canvas."
},
{
"id": "zd-display-properties",
"title": "Front and back faces",
"viewBox": "0 0 350 145",
"svg": "<path class=\"ln\" d=\"M30 35L145 55V115L30 95Z M205 35L320 55V115L205 95Z M85 75V20 M75 30L85 20L95 30 M260 75V125 M250 115L260 125L270 115\"/>",
"caption": "Double-sided display does not create thickness; Flip changes normal orientation."
}
],
"workflows": [
{
"title": "Flattened UV retopology",
"steps": [
"Export matching flat and simulated garment references from Marvelous Designer.",
"Remesh flattened panels while protecting intended borders.",
"Clean topology and match corresponding seam vertices in Maya.",
"Transfer the flat topology to the simulated shape using a validated correspondence method.",
"Check UVs, seam welding, deformation and normals before subdivision."
]
},
{
"title": "High-poly garment sculpt",
"steps": [
"Preserve a low-poly base and original simulated reference.",
"Subdivide progressively and project matching panels in isolation.",
"Add seams, folds and stitching on separate layers or meshes where appropriate.",
"Test surface noise at physical fabric scale.",
"Bake to the game-ready base and inspect in engine."
]
},
{
"title": "Troubleshooting seam artifacts",
"steps": [
"Inspect PolyFrame and open borders.",
"Compare matching seam vertex counts and positions.",
"Check doubled surfaces and unintended thickness.",
"Repair topology before projection or subdivision."
]
},
{
"title": "Seam and stitch brush production",
"steps": [
"Create a seamless grayscale height strip with consistent edges; test midpoint on a plane.",
"Choose FreeHand with LazyMouse for a continuous seam or a compatible curve insert brush for actual stitch geometry.",
"Tune spacing, size and intensity on a subdivided sample at intended scale.",
"Save brush and source alpha; test around a pocket corner and bake to the low-poly mesh."
]
},
{
"title": "Game-ready clothing quality control",
"steps": [
"Validate matching seam vertices, normals, UV islands and scale in Maya.",
"Preserve low-poly topology before adding high-poly detail.",
"Bake normal, AO and other needed maps with controlled cage and matching mesh names.",
"Inspect tangent-space convention, texture density, silhouette and deformation in the target engine."
]
},
{
"title": "Tactical fabric detailing",
"steps": [
"Separate major folds, construction seams and microtexture into different passes.",
"Match weave scale against real garment measurements.",
"Keep surface noise subtle and avoid baking exaggerated relief.",
"Inspect final normal map and material under neutral and grazing lighting."
]
}
],
"refs": [
{
"label": "Maxon reference guide",
"url": "https://help.maxon.net/zbr/en-us/Content/html/reference-guide/reference-guide.html"
},
{
"label": "Brush settings",
"url": "https://help.maxon.net/zbr/en-us/Content/html/reference-guide/brush/brush.html"
},
{
"label": "Stroke settings",
"url": "https://help.maxon.net/zbr/en-us/Content/html/reference-guide/stroke/stroke.html"
},
{
"label": "Alpha settings",
"url": "https://help.maxon.net/zbr/en-us/Content/html/reference-guide/alpha/alpha.html"
},
{
"label": "Maxon ZBrush on YouTube",
"url": "https://www.youtube.com/@MaxonZBrush"
}
]
});
