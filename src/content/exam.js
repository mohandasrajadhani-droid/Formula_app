/* Exam packs, one per chapter id, in our own words. Not copied from any textbook or question paper.
   Not yet checked by a teacher. **word** is highlighted. */
window.EXAM={c10k2:{
notes:[
['The two lenses',['A **convex lens** is thicker in the middle. It converges light.','A **concave lens** is thinner in the middle. It diverges light.']],
['Words to know',['**Optic centre (O):** the centre of the lens. A ray through it goes on almost unbent.','**Centre of curvature:** the centre of the sphere of which a lens surface is a part.','**Principal axis (optic axis):** the line joining the two centres of curvature.','**Principal focus (F):** where rays parallel to the axis meet (convex), or seem to come from (concave).','**Focal length (f):** the distance from O to F.','**Aperture:** the width of the lens that lets light through.']],
['Real and virtual images',['A **real image** is where rays actually meet. It can be caught on a screen.','A **virtual image** is where rays only seem to come from. It cannot be caught on a screen.']],
['Sign convention',['Measure all distances from the **optic centre**.','Along the incident light is **positive**, against it is negative. So **u is negative** for a real object.','Heights above the axis are positive, below are negative.','f is **positive** for a convex lens and **negative** for a concave lens.']],
['Formulas',['Lens equation: **1/f = 1/v − 1/u**','Magnification: **m = hi / ho = v / u**. Negative m: inverted. Positive m: erect.','Power: **P = 1/f**, with f in **metres**. Unit: **dioptre (D)**.','Lenses in contact: **P = P₁ + P₂**']],
['Quick focal length',['Focus a distant window or tree on a screen with a convex lens. The lens to screen distance is nearly **f**.']],
['Instruments',['**Compound microscope:** two convex lenses. The objective has a short focal length. The eyepiece magnifies the image made by the objective.','**Refracting telescope:** the objective has a **long focal length** and a wide aperture. The eyepiece has a short focal length.','**Spectacles:** concave lenses correct short sight and convex lenses correct long sight.']]],
diagrams:[
['Convex: object beyond 2F',1,2.6,'Image between F and 2F: real, inverted, smaller.'],
['Convex: object at 2F',1,2,'Image at 2F: real, inverted, same size.'],
['Convex: object between F and 2F',1,1.5,'Image beyond 2F: real, inverted, larger.'],
['Convex: object between O and F',1,.55,'Image on the same side: virtual, erect, larger. This is a magnifying glass.'],
['Concave: object anywhere',-1,1.7,'Image between F and O on the same side: virtual, erect, smaller.']],
qa:{
1:[['Which lens always gives a virtual, erect and smaller image?','Concave lens.'],['What is the SI unit of the power of a lens?','Dioptre (D).'],['A lens has power −2 D. Name the type of lens.','Concave lens.'],['Where must an object be so that a convex lens gives a real image of the same size?','At 2F.'],['Find the power of a convex lens of focal length 50 cm.','P = 1/0.5 m = +2 D.']],
2:[['Write two differences between a real and a virtual image.','A real image can be caught on a screen; a virtual image cannot. | A real image formed by one lens is inverted; a virtual one is erect.'],['The magnification of an image is −2. What does it tell you?','The image is twice as tall as the object. | The minus sign shows it is inverted, so it is real.'],['Lenses of power +5 D and −2 D are placed in contact. Find the power and focal length of the combination.','P = 5 + (−2) = +3 D. | f = 1/3 m = 33.3 cm.'],['An object 40 cm from a convex lens gives a real image 40 cm on the other side. Find f.','u = −40 cm, v = +40 cm. 1/f = 1/40 + 1/40 = 1/20. | f = 20 cm.']],
3:[['An object is 30 cm from a convex lens of focal length 20 cm. Find the image distance and magnification.','1/v = 1/f + 1/u = 1/20 − 1/30 = 1/60. | v = +60 cm, on the other side of the lens. | m = v/u = 60/(−30) = −2: real, inverted, twice as large.'],['A 6 cm tall object is 30 cm from a concave lens of focal length 15 cm. Find the position and height of the image.','1/v = −1/15 − 1/30 = −1/10, so v = −10 cm. | m = v/u = (−10)/(−30) = +1/3. | Height = 6 × 1/3 = 2 cm, virtual and erect.'],['A convex lens of focal length 10 cm is used as a magnifying glass with the object 5 cm away. Find v and m.','1/v = 1/10 − 1/5 = −1/10. | v = −10 cm, on the same side as the object. | m = (−10)/(−5) = +2: virtual, erect, twice as large.']],
5:[['An object 4 cm tall stands 15 cm from a convex lens of focal length 10 cm. (a) Write the given values with signs. (b) Find the image position. (c) Find its height. (d) Describe the image. (e) Find the power of the lens.','u = −15 cm, f = +10 cm, ho = +4 cm. | 1/v = 1/10 − 1/15 = 1/30, so v = +30 cm. | m = 30/(−15) = −2, so hi = −8 cm. | Real, inverted and enlarged, beyond 2F on the other side. | P = 1/0.1 = +10 D.'],['Compare a compound microscope with a refracting telescope: purpose, lenses used, focal length of the objective, aperture of the objective, and distance of the object.','Microscope: sees very small things. Telescope: sees distant things. | Both use an objective and an eyepiece. | Objective focal length: very short in a microscope, long in a telescope. | Objective aperture: small in a microscope, wide in a telescope to gather light. | Object: very close to a microscope, very far from a telescope.']]},
mcq:[
['A convex lens is also called a','converging lens|diverging lens|plane lens|cylindrical lens'],
['A ray parallel to the axis of a convex lens, after refraction,','passes through the focus|goes through the optic centre|returns the same way|goes on parallel'],
['An object is between F and 2F of a convex lens. The image is','real and larger|real and smaller|virtual and larger|virtual and smaller'],
['The focal length of a lens of power +4 D is','25 cm|4 cm|40 cm|2.5 cm'],
['A magnification of +0.5 means the image is','virtual, erect and smaller|real, inverted and smaller|virtual, erect and larger|real, inverted and larger'],
['The lens equation is','1/f = 1/v − 1/u|1/f = 1/v + 1/u|f = u + v|1/f = 1/u − 1/v'],
['The objective of a refracting telescope has a','long focal length|very short focal length|negative focal length|zero power'],
['An object at F of a convex lens gives an image','at a very great distance|at 2F|at the optic centre|between O and F']],
test:[[2,2],[3,0],[3,1],[5,0]]
}};
