/* Same format as physics.js. An optional 4th field is the spoken wording. */
window.SHEETS=window.SHEETS||{};SHEETS.M=String.raw`
# 10 | C | 1 | Real numbers
HCF and LCM ;; HCF(a,b)\times LCM(a,b)=a\times b ;; For two numbers only. ;; H C F times L C M equals a times b
HCF by primes ;; \begin{aligned}\text{HCF}=\ &\text{product of the smallest}\\&\text{powers of common primes}\end{aligned} ;; Fundamental theorem of arithmetic. ;; H C F equals the product of the smallest powers of common primes
LCM by primes ;; \begin{aligned}\text{LCM}=\ &\text{product of the greatest}\\&\text{powers of all primes}\end{aligned} ;; Use every prime that appears. ;; L C M equals the product of the greatest powers of all primes
Irrational numbers ;; \sqrt p\ \text{is irrational} ;; When p is prime. ;; the square root of p is irrational
# 10 | C | 2 | Polynomials
Sum of zeroes ;; \alpha+\beta=-\frac ba ;; For ax² + bx + c.
Product of zeroes ;; \alpha\beta=\frac ca ;; Same polynomial.
Polynomial from its zeroes ;; k[x^2-(\alpha+\beta)x+\alpha\beta] ;; k = any non-zero number. ;; k times x squared minus sum of zeroes times x plus product of zeroes
Useful identity ;; \alpha^2+\beta^2=(\alpha+\beta)^2-2\alpha\beta ;; *Often needed in problems.
# 10 | C | 3 | Pair of linear equations in two variables
General form ;; a_1x+b_1y+c_1=0,\quad a_2x+b_2y+c_2=0 ;; Both equations in the same form.
One solution ;; \frac{a_1}{a_2}\ne\frac{b_1}{b_2} ;; Lines cross.
No solution ;; \frac{a_1}{a_2}=\frac{b_1}{b_2}\ne\frac{c_1}{c_2} ;; Lines are parallel.
Infinitely many solutions ;; \frac{a_1}{a_2}=\frac{b_1}{b_2}=\frac{c_1}{c_2} ;; Lines coincide.
# 10 | C | 4 | Quadratic equations
Standard form ;; ax^2+bx+c=0 ;; a is not zero.
Quadratic formula ;; x=\frac{-b\pm\sqrt{b^2-4ac}}{2a} ;; When the discriminant is not negative.
Discriminant ;; D=b^2-4ac ;; D > 0 two distinct roots, D = 0 equal roots, D < 0 no real roots.
Equal roots ;; x=-\frac{b}{2a} ;; When D = 0.
# 10 | C | 5 | Arithmetic progressions
nth term ;; a_n=a+(n-1)d ;; a = first term, d = common difference.
Common difference ;; d=a_{n}-a_{n-1} ;; Same for all pairs of neighbours. ;; d equals a n minus the term before it
Sum of n terms ;; S_n=\frac n2[2a+(n-1)d] ;; When the last term is not known.
Sum using the last term ;; S_n=\frac n2(a+l) ;; l = last term.
nth term from the sum ;; a_n=S_n-S_{n-1} ;; For n > 1. ;; a n equals S n minus S of n minus 1
First n natural numbers ;; S=\frac{n(n+1)}{2} ;; 1 + 2 + 3 + … + n.
# 10 | C | 6 | Triangles
Basic proportionality theorem ;; \frac{AD}{DB}=\frac{AE}{EC} ;; When DE is parallel to BC in triangle ABC.
Similar triangles ;; \frac{AB}{DE}=\frac{BC}{EF}=\frac{CA}{FD} ;; Angles equal too. Tests: AAA, SSS, SAS.
Pythagoras theorem ;; c^2=a^2+b^2 ;; c = hypotenuse.
Ratio of areas ;; \frac{\text{area}_1}{\text{area}_2}=\left(\frac{s_1}{s_2}\right)^2 ;; * Similar triangles; s = matching sides. ;; ratio of areas equals the square of the ratio of matching sides
# 10 | C | 7 | Coordinate geometry
Distance formula ;; d=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2} ;; From the origin: √(x² + y²).
Section formula ;; \left(\frac{m_1x_2+m_2x_1}{m_1+m_2},\frac{m_1y_2+m_2y_1}{m_1+m_2}\right) ;; Divides inside in the ratio m₁ : m₂. ;; x is m 1 x 2 plus m 2 x 1, over m 1 plus m 2; y is m 1 y 2 plus m 2 y 1, over m 1 plus m 2
Midpoint ;; \left(\frac{x_1+x_2}{2},\frac{y_1+y_2}{2}\right) ;; Ratio 1 : 1. ;; x 1 plus x 2 over 2, and y 1 plus y 2 over 2
Centroid ;; \left(\frac{x_1+x_2+x_3}{3},\frac{y_1+y_2+y_3}{3}\right) ;; *Meeting point of the medians. ;; the average of the three x values, and the average of the three y values
# 10 | C | 8 | Introduction to trigonometry
Ratios ;; \sin A=\frac{\text{opposite}}{\text{hypotenuse}},\quad\cos A=\frac{\text{adjacent}}{\text{hypotenuse}},\quad\tan A=\frac{\text{opposite}}{\text{adjacent}} ;; Right triangle.
Reciprocals ;; \cosec A=\frac1{\sin A},\quad\sec A=\frac1{\cos A},\quad\cot A=\frac1{\tan A} ;; Flip the ratio.
Quotient ;; \tan A=\frac{\sin A}{\cos A} ;; cot A is the reverse.
First identity ;; \sin^2A+\cos^2A=1 ;; True for every angle.
Second identity ;; 1+\tan^2A=\sec^2A ;; Not for 90°.
Third identity ;; 1+\cot^2A=\cosec^2A ;; Not for 0°.
Sine values ;; \begin{aligned}\sin0^\circ&=0,&\sin30^\circ&=\tfrac12\\\sin45^\circ&=\tfrac1{\sqrt2},&\sin60^\circ&=\tfrac{\sqrt3}2\\\sin90^\circ&=1\end{aligned} ;; Read backwards for cos. ;; sine 0 is 0, sine 30 is half, sine 45 is 1 over root 2, sine 60 is root 3 over 2, sine 90 is 1
Tangent values ;; \tan0^\circ=0,\ \tan30^\circ=\tfrac1{\sqrt3},\ \tan45^\circ=1,\ \tan60^\circ=\sqrt3 ;; tan 90° is not defined. ;; tan 0 is 0, tan 30 is 1 over root 3, tan 45 is 1, tan 60 is root 3
# 10 | C | 9 | Some applications of trigonometry
Height from distance ;; h=d\tan\theta ;; θ = angle of elevation, d = distance along the ground.
Length of the line of sight ;; l=\frac{h}{\sin\theta} ;; Also the length of a ladder or kite string.
Two angles from two points ;; h=\frac{x}{\cot\alpha-\cot\beta} ;; *x = distance between the points, on one side; β > α.
# 10 | C | 10 | Circles
Tangent and radius ;; OP\perp PT ;; P = point of contact. ;; radius O P is perpendicular to tangent P T
Length of a tangent ;; PT=\sqrt{OP^2-r^2} ;; P = outside point, O = centre. ;; P T equals the square root of O P squared minus r squared
Tangents from a point ;; PA=PB ;; Equal lengths.
Angle between two tangents ;; \angle APB+\angle AOB=180^\circ ;; *O = centre. ;; angle A P B plus angle A O B equals 180 degrees
# 10 | C | 11 | Areas related to circles
Area and circumference ;; A=\pi r^2,\quad C=2\pi r ;; π = 22/7 or 3.14.
Length of an arc ;; l=\frac{\theta}{360}\times2\pi r ;; θ in degrees.
Area of a sector ;; A=\frac{\theta}{360}\times\pi r^2 ;; Also half × l × r.
Area of a segment ;; \text{area of sector}-\text{area of triangle} ;; Minor segment.
# 10 | C | 12 | Surface areas and volumes
Cuboid ;; S=2(lb+bh+hl),\quad V=lbh ;; Cube: 6a² and a³.
Cylinder ;; CSA=2\pi rh,\quad V=\pi r^2h ;; Total surface = 2πr(r + h). ;; curved surface equals 2 pi r h, volume equals pi r squared h
Cone ;; CSA=\pi rl,\quad V=\tfrac13\pi r^2h ;; Total surface = πr(l + r). ;; curved surface equals pi r l, volume equals one third pi r squared h
Slant height ;; l=\sqrt{r^2+h^2} ;; Cone.
Sphere ;; S=4\pi r^2,\quad V=\tfrac43\pi r^3 ;; Surface and volume.
Hemisphere ;; CSA=2\pi r^2,\quad V=\tfrac23\pi r^3 ;; Total surface = 3πr². ;; curved surface equals 2 pi r squared, volume equals two thirds pi r cubed
# 10 | C | 13 | Statistics
Mean, direct method ;; \bar x=\frac{\sum f_ix_i}{\sum f_i} ;; x = class mark.
Mean, assumed mean ;; \bar x=a+\frac{\sum f_id_i}{\sum f_i} ;; d = x − a.
Mean, step deviation ;; \bar x=a+\left(\frac{\sum f_iu_i}{\sum f_i}\right)h ;; u = (x − a)/h.
Median ;; l+\left(\frac{\frac n2-cf}{f}\right)h ;; cf = cumulative frequency before the median class. ;; median equals l plus, n over 2 minus c f, over f, times h
Mode ;; l+\left(\frac{f_1-f_0}{2f_1-f_0-f_2}\right)h ;; f₁ = modal class; f₀ before it, f₂ after it. ;; mode equals l plus, f 1 minus f 0, over 2 f 1 minus f 0 minus f 2, times h
Link between the three ;; 3\,\text{Median}=\text{Mode}+2\,\text{Mean} ;; Empirical rule.
# 10 | C | 14 | Probability
Probability ;; P(E)=\frac{\text{favourable outcomes}}{\text{all outcomes}} ;; Equally likely outcomes.
Complement ;; P(\bar E)=1-P(E) ;; Probability that E does not happen.
Range ;; 0\le P(E)\le1 ;; 0 impossible, 1 certain.
# 10 | K | 1 | Arithmetic sequences
Common difference ;; d=x_2-x_1 ;; Any term minus the one before it.
Term from the first ;; x_n=x_1+(n-1)d ;; Add d, n − 1 times.
Term from any term ;; x_n=x_m+(n-m)d ;; Term difference = position difference × common difference.
Difference from two terms ;; d=\frac{x_n-x_m}{n-m} ;; Term difference ÷ position difference.
Is a number a term? ;; \frac{\text{number}-x_1}{d}=\text{whole number} ;; If so, it is in the sequence.
Pairs of terms ;; x_1+x_n=x_2+x_{n-1} ;; Equal position sums give equal term sums. ;; first term plus last term equals second term plus last but one
Middle term ;; \text{middle term}=\frac{x_1+x_n}{2} ;; Odd number of terms.
# 10 | K | 2 | Circles and angles
Angle at the centre ;; \text{central angle}=2\times\text{angle on the other arc} ;; Standing on the same arc.
Angle in a semicircle ;; 90^\circ ;; The diameter makes a right angle at any point on the circle.
Angles in the same part ;; \angle APB=\angle AQB ;; P and Q on the same arc. ;; angle A P B equals angle A Q B
Cyclic quadrilateral ;; \angle A+\angle C=180^\circ ;; Opposite angles. ;; angle A plus angle C equals 180 degrees
Arc length and angle ;; \frac{\text{arc}}{2\pi r}=\frac{\theta}{360} ;; θ = central angle in degrees.
# 10 | K | 3 | Arithmetic sequence and algebra
Algebraic form ;; x_n=dn+(x_1-d) ;; Same as an + b, where a is the common difference.
First n natural numbers ;; 1+2+\cdots+n=\frac{n(n+1)}{2} ;; Learn this one first.
First n even numbers ;; 2+4+\cdots+2n=n(n+1) ;; Twice the natural numbers.
First n odd numbers ;; 1+3+\cdots+(2n-1)=n^2 ;; Always a perfect square.
Sum of n terms ;; S_n=\frac n2(x_1+x_n) ;; Half × number of terms × (first + last).
Sum from the algebraic form ;; x_n=an+b\Rightarrow S_n=a\frac{n(n+1)}2+bn ;; Has the form pn² + qn. ;; if x n equals a n plus b, then S n equals a times n into n plus 1 over 2, plus b n
Sum with an odd count ;; S_n=n\times\text{middle term} ;; n odd.
# 10 | K | 4 | Mathematics of chance
Probability ;; P=\frac{\text{favourable results}}{\text{all results}} ;; Equally likely results.
Two choices together ;; \text{total pairs}=m\times n ;; m ways for one, n ways for the other.
Geometric probability ;; P=\frac{\text{area of the part}}{\text{whole area}} ;; Point marked without looking.
Not happening ;; P(\text{not})=1-P ;; The two add to 1. ;; probability of not happening equals 1 minus P
# 10 | K | 5 | Second degree equations
Completing the square ;; x^2+2ax+a^2=(x+a)^2 ;; Add the square of half the x coefficient.
Quadratic formula ;; x=\frac{-b\pm\sqrt{b^2-4ac}}{2a} ;; For ax² + bx + c = 0.
Discriminant ;; b^2-4ac ;; Positive: two solutions. Zero: one. Negative: none.
Sum and product problem ;; x^2-sx+p=0 ;; Numbers with sum s and product p.
Rectangle of given perimeter ;; \left(\frac p4+x\right)\left(\frac p4-x\right)=\text{area} ;; p = perimeter; the sides differ equally from p/4. ;; p over 4 plus x, times p over 4 minus x, equals area
# 10 | K | 6 | Trigonometry
Sides of 45°, 45°, 90° ;; 1:1:\sqrt2 ;; Isosceles right triangle. ;; 1 to 1 to root 2
Sides of 30°, 60°, 90° ;; 1:\sqrt3:2 ;; Half of an equilateral triangle. ;; 1 to root 3 to 2
Sine, cosine, tangent ;; \sin x=\frac{\text{opposite}}{\text{hypotenuse}},\quad\cos x=\frac{\text{adjacent}}{\text{hypotenuse}},\quad\tan x=\frac{\text{opposite}}{\text{adjacent}} ;; Right triangle.
Length of a chord ;; 2r\sin\frac c2 ;; c = central angle.
Side and circumradius ;; \frac{a}{\sin A}=2R ;; R = radius of the circumcircle.
Area of a triangle ;; \tfrac12ab\sin C ;; C = angle between a and b.
Area of an equilateral triangle ;; \frac{\sqrt3}{4}a^2 ;; a = side.
Height problems ;; h=d\tan\theta ;; θ = angle of elevation.
# 10 | K | 7 | Coordinates
Point on the x axis ;; (x,0) ;; On the y axis: (0, y). ;; x, 0
Distance along an axis ;; |x_2-x_1| ;; Line parallel to the x axis.
Distance between two points ;; \sqrt{(x_2-x_1)^2+(y_2-y_1)^2} ;; From Pythagoras.
Distance from the origin ;; \sqrt{x^2+y^2} ;; Origin = (0, 0).
# 10 | K | 8 | Tangents
Tangent and radius ;; 90^\circ ;; At the point of contact.
Tangents and the centre ;; \angle APB=180^\circ-\angle AOB ;; Tangents at A and B meet at P. ;; angle A P B equals 180 degrees minus angle A O B
Tangents from a point ;; PA=PB ;; Equal lengths.
Tangent and chord ;; \text{angle with tangent}=\text{angle in the other part} ;; Half the central angle of the chord.
Tangent length ;; \sqrt{d^2-r^2} ;; d = distance of the point from the centre.
Radius of the incircle ;; r=\frac As ;; A = area, s = half the perimeter.
# 10 | K | 9 | Polynomials and equations
Factor and solution ;; p(a)=0\iff(x-a)\ \text{is a factor} ;; Works both ways. ;; p of a equals 0 exactly when x minus a is a factor
Remainder ;; \text{remainder of }p(x)\div(x-a)=p(a) ;; Make a factor by subtracting p(a). ;; the remainder when p of x is divided by x minus a is p of a
Common factor ;; p(x)-p(a)=(x-a)q(x) ;; x − a always divides p(x) − p(a). ;; p of x minus p of a equals x minus a times q of x
Factorising a quadratic ;; x^2-(a+b)x+ab=(x-a)(x-b) ;; a and b are the solutions.
# 10 | K | 10 | Circles and lines
Chords crossing inside ;; PA\times PB=PC\times PD ;; Chords AB and CD meet at P.
Chords meeting outside ;; PA\times PB=PC\times PD ;; Same rule for an outside point.
Diameter and half chord ;; PA\times PB=PC^2 ;; AB = diameter, PC perpendicular to it.
Tangent and secant ;; PT^2=PA\times PB ;; PT = tangent. ;; P T squared equals P A times P B
# 10 | K | 11 | Geometry and algebra
Midpoint ;; \left(\frac{x_1+x_2}{2},\frac{y_1+y_2}{2}\right) ;; Average of the coordinates. ;; x 1 plus x 2 over 2, and y 1 plus y 2 over 2
Dividing in the ratio m : n ;; \left(x_1+\tfrac{m}{m+n}(x_2-x_1),\ y_1+\tfrac{m}{m+n}(y_2-y_1)\right) ;; Measured from the first point. ;; from the first point, go m over m plus n of the change in x, and the same fraction of the change in y
Fourth corner of a parallelogram ;; (x_1+x_3-x_2,\ y_1+y_3-y_2) ;; Opposite corners have equal sums. ;; x 1 plus x 3 minus x 2, and y 1 plus y 3 minus y 2
Slope ;; m=\frac{y_2-y_1}{x_2-x_1} ;; Same all along a line.
Equation of a line ;; y-y_1=m(x-x_1) ;; Slope m through (x₁, y₁).
Equation of a circle ;; (x-a)^2+(y-b)^2=r^2 ;; Centre (a, b), radius r.
# 10 | K | 12 | Solids
Square pyramid, slant height ;; l^2=h^2+\left(\frac a2\right)^2 ;; a = base edge.
Square pyramid, lateral edge ;; e^2=l^2+\left(\frac a2\right)^2 ;; Also e² = h² + (half the base diagonal)².
Square pyramid, surface ;; a^2+2al ;; Lateral surface = 2al.
Pyramid, volume ;; \tfrac13\times\text{base area}\times\text{height} ;; Square base: a²h/3.
Cone from a sector ;; \frac rl=\frac{x}{360} ;; x = central angle of the sector, l = its radius.
Cone, curved surface ;; \pi rl ;; l² = r² + h².
Cone, volume ;; \tfrac13\pi r^2h ;; One third of the cylinder.
Sphere ;; S=4\pi r^2,\quad V=\tfrac43\pi r^3 ;; Surface and volume.
Hemisphere ;; S=3\pi r^2,\quad V=\tfrac23\pi r^3 ;; Total surface of a solid hemisphere.
# 10 | K | 13 | Statistics
Mean ;; \frac{\text{sum}}{\text{number}} ;; From a table: sum of f × x ÷ sum of f.
Median of raw data ;; \text{middle value in order} ;; Even count: mean of the two middle values.
Median from a frequency table ;; \text{value at position}\ \frac{n+1}{2} ;; Use cumulative frequency. ;; the value at position n plus 1 over 2
Median from classes ;; l+\left(\frac n2-cf\right)\frac wf ;; w = class width, f = frequency of the median class. ;; l plus, n over 2 minus c f, times w over f
# 11 | B | 1 | Sets
Number of subsets ;; 2^n ;; Set with n elements. Proper subsets: 2ⁿ − 1.
Union of two sets ;; n(A\cup B)=n(A)+n(B)-n(A\cap B) ;; Disjoint sets: last term is zero.
Union of three sets ;; \begin{aligned}n(A\cup B\cup C)&=n(A)+n(B)+n(C)\\&-n(A\cap B)-n(B\cap C)\\&-n(C\cap A)+n(A\cap B\cap C)\end{aligned} ;; Add singles, subtract pairs, add the triple. ;; add the three singles, subtract the three pairs, then add the common part of all three
Difference of sets ;; A-B=A\cap B' ;; In A but not in B.
De Morgan's laws ;; (A\cup B)'=A'\cap B',\quad(A\cap B)'=A'\cup B' ;; The dash means complement. ;; complement of A union B equals A complement intersection B complement, and complement of A intersection B equals A complement union B complement
Distributive law ;; A\cap(B\cup C)=(A\cap B)\cup(A\cap C) ;; Union and intersection may be swapped.
# 11 | B | 2 | Relations and functions
Cartesian product ;; n(A\times B)=n(A)\times n(B) ;; Ordered pairs (a, b). ;; n of A cross B equals n of A times n of B
Number of relations ;; 2^{mn} ;; From a set of m elements to one of n.
Number of functions ;; n^m ;; From m elements to n elements.
Algebra of functions ;; (f\pm g)(x)=f(x)\pm g(x) ;; Domain = common part of both domains. ;; f plus or minus g, of x, equals f of x plus or minus g of x
Modulus function ;; |x|=\begin{cases}x,&x\ge0\\-x,&x<0\end{cases} ;; Range: zero and all positive reals. ;; the size of x equals x when x is zero or more, and minus x when x is negative
Greatest integer function ;; [x]\le x<[x]+1 ;; [2.7] = 2 and [−2.7] = −3. ;; the greatest integer of x is less than or equal to x, and x is less than that integer plus 1
# 11 | B | 3 | Trigonometric functions
Degrees and radians ;; \pi\ \text{radians}=180^\circ ;; Radians = degrees × π/180.
Arc length ;; l=r\theta ;; θ in radians.
Identities ;; \sin^2x+\cos^2x=1,\quad1+\tan^2x=\sec^2x ;; Also 1 + cot² x = cosec² x.
Sine of a sum ;; \sin(x\pm y)=\sin x\cos y\pm\cos x\sin y ;; Sign stays the same. ;; sine of x plus or minus y equals sine x cos y plus or minus cos x sine y
Cosine of a sum ;; \cos(x\pm y)=\cos x\cos y\mp\sin x\sin y ;; Sign changes. ;; cos of x plus or minus y equals cos x cos y minus or plus sine x sine y
Tangent of a sum ;; \tan(x\pm y)=\frac{\tan x\pm\tan y}{1\mp\tan x\tan y} ;; Top sign with top sign. ;; tan of x plus or minus y equals tan x plus or minus tan y, over 1 minus or plus tan x tan y
Double angle, sine ;; \sin2x=2\sin x\cos x=\frac{2\tan x}{1+\tan^2x} ;; Two forms.
Double angle, cosine ;; \cos2x=\cos^2x-\sin^2x=2\cos^2x-1=1-2\sin^2x ;; Pick the form that suits.
Double angle, tangent ;; \tan2x=\frac{2\tan x}{1-\tan^2x} ;; tan² x is not 1.
Triple angle ;; \sin3x=3\sin x-4\sin^3x,\quad\cos3x=4\cos^3x-3\cos x ;; Signs swap between the two.
Triple angle, tangent ;; \tan3x=\frac{3\tan x-\tan^3x}{1-3\tan^2x} ;; From tan (2x + x).
Sum to product, sine ;; \sin x+\sin y=2\sin\frac{x+y}2\cos\frac{x-y}2 ;; For a difference: 2 cos (half sum) sin (half difference). ;; sine x plus sine y equals 2 sine of half the sum, times cos of half the difference
Sum to product, cosine ;; \cos x+\cos y=2\cos\frac{x+y}2\cos\frac{x-y}2 ;; For a difference: −2 sin (half sum) sin (half difference). ;; cos x plus cos y equals 2 cos of half the sum, times cos of half the difference
Products to sums ;; 2\sin x\cos y=\sin(x+y)+\sin(x-y) ;; Also 2 cos x cos y = cos (x + y) + cos (x − y). ;; 2 sine x cos y equals sine of x plus y, plus sine of x minus y
General solutions ;; \begin{aligned}\sin x=\sin y&:x=n\pi+(-1)^ny\\\cos x=\cos y&:x=2n\pi\pm y\\\tan x=\tan y&:x=n\pi+y\end{aligned} ;; * n = any integer. ;; for sine, x equals n pi plus minus 1 to the power n times y; for cos, x equals 2 n pi plus or minus y; for tan, x equals n pi plus y
# 11 | B | 4 | Complex numbers and quadratic equations
Powers of i ;; i^2=-1,\quad i^3=-i,\quad i^4=1 ;; The pattern repeats every four.
Product ;; (a+ib)(c+id)=(ac-bd)+i(ad+bc) ;; Multiply out, using i² = −1. ;; the product equals a c minus b d, plus i times a d plus b c
Modulus ;; |z|=\sqrt{a^2+b^2} ;; z = a + ib. ;; modulus of z equals the square root of a squared plus b squared
Conjugate ;; \bar z=a-ib,\quad z\bar z=|z|^2 ;; Mirror image in the real axis. ;; z bar equals a minus i b, and z times z bar equals modulus of z squared
Multiplicative inverse ;; z^{-1}=\frac{\bar z}{|z|^2}=\frac{a-ib}{a^2+b^2} ;; z not zero. ;; z inverse equals z bar over modulus of z squared, equals a minus i b over a squared plus b squared
Roots with D < 0 ;; x=\frac{-b\pm i\sqrt{4ac-b^2}}{2a} ;; Real coefficients: roots come in conjugate pairs.
Polar form ;; z=r(\cos\theta+i\sin\theta) ;; * r = |z|, θ = argument. ;; z equals r times cos theta plus i sine theta
# 11 | B | 5 | Linear inequalities
Adding ;; a<b\Rightarrow a+c<b+c ;; Subtracting works too.
Multiplying by a positive ;; a<b,\ c>0\Rightarrow ac<bc ;; Sign stays.
Multiplying by a negative ;; a<b,\ c<0\Rightarrow ac>bc ;; Sign turns round.
Modulus inequalities ;; |x|<a\Rightarrow-a<x<a ;; |x| > a means x < −a or x > a. ;; if the size of x is less than a, then x lies between minus a and a
# 11 | B | 6 | Permutations and combinations
Multiplication principle ;; m\times n ;; m ways for one event, then n ways for the next.
Factorial ;; n!=n(n-1)! ;; 0! = 1. ;; n factorial equals n times n minus 1 factorial
Permutations ;; {}^nP_r=\frac{n!}{(n-r)!} ;; Order matters. ;; n P r equals n factorial over n minus r factorial
With repetition ;; n^r ;; r places, n choices for each.
Objects that repeat ;; \frac{n!}{p!\,q!\,r!} ;; p, q and r alike of each kind. ;; n factorial over p factorial q factorial r factorial
Combinations ;; {}^nC_r=\frac{n!}{r!\,(n-r)!} ;; Order does not matter. ;; n C r equals n factorial over r factorial times n minus r factorial
Link between them ;; {}^nP_r={}^nC_r\times r! ;; Choose, then arrange. ;; n P r equals n C r times r factorial
Symmetry ;; {}^nC_r={}^nC_{n-r} ;; Choosing r is the same as leaving n − r. ;; n C r equals n C n minus r
Pascal's rule ;; {}^nC_r+{}^nC_{r-1}={}^{n+1}C_r ;; Builds Pascal's triangle. ;; n C r plus n C r minus 1 equals n plus 1 C r
# 11 | B | 7 | Binomial theorem
Binomial theorem ;; (a+b)^n=\sum_{r=0}^{n}{}^nC_r\,a^{n-r}b^r ;; It has n + 1 terms. ;; a plus b to the power n equals the sum from r equals 0 to n of n C r, a to the power n minus r, b to the power r
Special case ;; (1+x)^n=1+nx+\frac{n(n-1)}{2!}x^2+\cdots+x^n ;; n a positive whole number. ;; 1 plus x to the power n equals 1 plus n x plus n into n minus 1 over 2 factorial, x squared, and so on up to x to the power n
Sum of coefficients ;; {}^nC_0+{}^nC_1+\cdots+{}^nC_n=2^n ;; Put a = b = 1. ;; the sum of all n C r equals 2 to the power n
General term ;; T_{r+1}={}^nC_r\,a^{n-r}b^r ;; * The (r + 1)th term. ;; the r plus first term equals n C r, a to the power n minus r, b to the power r
Middle term ;; T_{\frac n2+1} ;; * n even. If n is odd there are two. ;; the term number n over 2 plus 1
# 11 | B | 8 | Sequences and series
Term of a GP ;; a_n=ar^{n-1} ;; a = first term, r = common ratio.
Sum of a GP ;; S_n=\frac{a(r^n-1)}{r-1} ;; r not 1. If r = 1, the sum is na.
Sum of an infinite GP ;; S=\frac{a}{1-r} ;; Only when r lies between −1 and 1.
Geometric mean ;; G=\sqrt{ab} ;; a and b positive.
Arithmetic mean ;; A=\frac{a+b}2 ;; A ≥ G always.
AP reminder ;; a_n=a+(n-1)d,\quad S_n=\frac n2[2a+(n-1)d] ;; From Class 10.
Sum of squares ;; \sum n^2=\frac{n(n+1)(2n+1)}6 ;; * 1² + 2² + … + n². ;; the sum of squares equals n, times n plus 1, times 2 n plus 1, all over 6
Sum of cubes ;; \sum n^3=\left[\frac{n(n+1)}2\right]^2 ;; * Square of the sum of the numbers. ;; the sum of cubes equals the square of n times n plus 1 over 2
# 11 | B | 9 | Straight lines
Slope ;; m=\tan\theta=\frac{y_2-y_1}{x_2-x_1} ;; θ = angle with the positive x axis.
Parallel and perpendicular ;; m_1=m_2,\quad m_1m_2=-1 ;; First parallel, second perpendicular.
Angle between two lines ;; \tan\theta=\left|\frac{m_2-m_1}{1+m_1m_2}\right| ;; The acute angle. ;; tan theta equals the size of m 2 minus m 1 over 1 plus m 1 m 2
Point–slope form ;; y-y_1=m(x-x_1) ;; Passes through (x₁, y₁).
Two-point form ;; y-y_1=\frac{y_2-y_1}{x_2-x_1}(x-x_1) ;; Slope from the two points.
Slope–intercept form ;; y=mx+c ;; c = y intercept.
Intercept form ;; \frac xa+\frac yb=1 ;; a, b = intercepts on the axes.
Distance of a point ;; d=\frac{|Ax_1+By_1+C|}{\sqrt{A^2+B^2}} ;; From the line Ax + By + C = 0. ;; d equals the size of A x 1 plus B y 1 plus C, over the square root of A squared plus B squared
Distance between parallel lines ;; d=\frac{|C_1-C_2|}{\sqrt{A^2+B^2}} ;; Same A and B in both equations. ;; d equals the size of C 1 minus C 2, over the square root of A squared plus B squared
# 11 | B | 10 | Conic sections
Circle ;; (x-h)^2+(y-k)^2=r^2 ;; Centre (h, k).
Circle, general form ;; x^2+y^2+2gx+2fy+c=0,\quad r=\sqrt{g^2+f^2-c} ;; Centre (−g, −f).
Parabola ;; y^2=4ax ;; Focus (a, 0), directrix x = −a, latus rectum 4a.
Ellipse ;; \frac{x^2}{a^2}+\frac{y^2}{b^2}=1,\quad c^2=a^2-b^2 ;; a > b. Foci (±c, 0).
Ellipse, eccentricity ;; e=\frac ca<1,\quad\text{latus rectum}=\frac{2b^2}a ;; Major axis 2a, minor axis 2b.
Hyperbola ;; \frac{x^2}{a^2}-\frac{y^2}{b^2}=1,\quad c^2=a^2+b^2 ;; Foci (±c, 0).
Hyperbola, eccentricity ;; e=\frac ca>1,\quad\text{latus rectum}=\frac{2b^2}a ;; Transverse axis 2a, conjugate axis 2b.
# 11 | B | 11 | Introduction to three dimensional geometry
Distance ;; \sqrt{(x_2-x_1)^2+(y_2-y_1)^2+(z_2-z_1)^2} ;; Between two points in space.
Distance from the origin ;; \sqrt{x^2+y^2+z^2} ;; Origin = (0, 0, 0).
Section formula ;; \left(\frac{mx_2+nx_1}{m+n},\frac{my_2+ny_1}{m+n},\frac{mz_2+nz_1}{m+n}\right) ;; * Divides inside in the ratio m : n. ;; each coordinate is m times the second plus n times the first, over m plus n
# 11 | B | 12 | Limits and derivatives
Power limit ;; \lim_{x\to a}\frac{x^n-a^n}{x-a}=na^{n-1} ;; For rational n and positive a.
Trigonometric limits ;; \lim_{x\to0}\frac{\sin x}{x}=1,\quad\lim_{x\to0}\frac{1-\cos x}{x}=0 ;; x in radians.
First principle ;; f'(x)=\lim_{h\to0}\frac{f(x+h)-f(x)}{h} ;; Definition of the derivative.
Power rule ;; \frac{d}{dx}(x^n)=nx^{n-1} ;; Derivative of a constant is zero.
Product rule ;; (uv)'=u'v+uv' ;; First changes, then second. ;; derivative of u v equals u dash v plus u v dash
Quotient rule ;; \left(\frac uv\right)'=\frac{u'v-uv'}{v^2} ;; v not zero. ;; derivative of u over v equals u dash v minus u v dash, over v squared
Sine and cosine ;; \frac{d}{dx}(\sin x)=\cos x,\quad\frac{d}{dx}(\cos x)=-\sin x ;; Note the minus sign.
Tangent ;; \frac{d}{dx}(\tan x)=\sec^2x ;; From the quotient rule.
Exponential and log limits ;; \lim_{x\to0}\frac{e^x-1}{x}=1,\quad\lim_{x\to0}\frac{\ln(1+x)}{x}=1 ;; *
# 11 | B | 13 | Statistics
Mean deviation about the mean ;; \frac{\sum f_i|x_i-\bar x|}{N} ;; About the median, use the median instead. ;; the sum of f times the size of x minus x bar, over N
Variance ;; \sigma^2=\frac{\sum(x_i-\bar x)^2}{n} ;; Mean of squared deviations.
Standard deviation ;; \sigma=\frac1N\sqrt{N\sum f_ix_i^2-\left(\sum f_ix_i\right)^2} ;; Frequency table. ;; sigma equals 1 over N, times the square root of N times the sum of f x squared, minus the square of the sum of f x
Short-cut method ;; \sigma=\frac hN\sqrt{N\sum f_iy_i^2-\left(\sum f_iy_i\right)^2} ;; y = (x − A)/h. ;; sigma equals h over N, times the square root of N times the sum of f y squared, minus the square of the sum of f y
Coefficient of variation ;; CV=\frac{\sigma}{\bar x}\times100 ;; * Smaller means more consistent. ;; coefficient of variation equals sigma over x bar, times 100
# 11 | B | 14 | Probability
Probability of an event ;; P(E)=\frac{n(E)}{n(S)} ;; S = sample space, equally likely outcomes.
Addition rule ;; P(A\cup B)=P(A)+P(B)-P(A\cap B) ;; Mutually exclusive: the last term is zero.
Complement ;; P(A')=1-P(A) ;; Not A.
Only A ;; P(A\cap B')=P(A)-P(A\cap B) ;; A happens but B does not.
# 12 | B | 1 | Relations and functions
Equivalence relation ;; \text{reflexive}+\text{symmetric}+\text{transitive} ;; All three are needed.
One-one function ;; f(x_1)=f(x_2)\Rightarrow x_1=x_2 ;; Injective.
Onto function ;; \text{range}=\text{codomain} ;; Surjective. Both together: bijective.
One-one functions on n elements ;; n! ;; From a set of n elements to itself. ;; n factorial
Composition ;; (g\circ f)(x)=g(f(x)) ;; * Inner function first. ;; g of f of x
Inverse ;; f^{-1}\circ f=I ;; * Exists only for bijective functions. ;; f inverse of f is the identity function
# 12 | B | 2 | Inverse trigonometric functions
Range of inverse sine ;; -\frac\pi2\le\sin^{-1}x\le\frac\pi2 ;; Domain: −1 to 1.
Range of inverse cosine ;; 0\le\cos^{-1}x\le\pi ;; Domain: −1 to 1.
Range of inverse tangent ;; -\frac\pi2<\tan^{-1}x<\frac\pi2 ;; Domain: all real numbers.
Negative inputs ;; \sin^{-1}(-x)=-\sin^{-1}x,\quad\cos^{-1}(-x)=\pi-\cos^{-1}x ;; tan inverse behaves like sine inverse. ;; sine inverse of minus x equals minus sine inverse x; cos inverse of minus x equals pi minus cos inverse x
Complementary pairs ;; \sin^{-1}x+\cos^{-1}x=\frac\pi2 ;; Also tan inverse x + cot inverse x.
Sum of inverse tangents ;; \tan^{-1}x+\tan^{-1}y=\tan^{-1}\frac{x+y}{1-xy} ;; * When xy < 1.
Double inverse tangent ;; 2\tan^{-1}x=\sin^{-1}\frac{2x}{1+x^2} ;; * For x from −1 to 1.
# 12 | B | 3 | Matrices
Order of a product ;; (m\times n)(n\times p)=m\times p ;; Inner orders must match. ;; an m by n matrix times an n by p matrix is m by p
Transpose of a product ;; (AB)'=B'A' ;; Order turns round. ;; transpose of A B equals B transpose A transpose
Symmetric and skew-symmetric ;; A'=A,\quad A'=-A ;; Skew-symmetric: the diagonal is zero. ;; symmetric: A transpose equals A; skew symmetric: A transpose equals minus A
Splitting a matrix ;; A=\tfrac12(A+A')+\tfrac12(A-A') ;; Symmetric part + skew-symmetric part. ;; A equals half of A plus A transpose, plus half of A minus A transpose
Inverse of a product ;; (AB)^{-1}=B^{-1}A^{-1} ;; Order turns round. ;; inverse of A B equals B inverse A inverse
# 12 | B | 4 | Determinants
Order 2 ;; \begin{vmatrix}a&b\\c&d\end{vmatrix}=ad-bc ;; Down minus up. ;; the determinant of a, b, c, d equals a d minus b c
Area of a triangle ;; \Delta=\frac12\begin{vmatrix}x_1&y_1&1\\x_2&y_2&1\\x_3&y_3&1\end{vmatrix} ;; Take the positive value. Zero means the points are in line. ;; half the determinant with rows x 1, y 1, 1; x 2, y 2, 1; x 3, y 3, 1
Scalar multiple ;; |kA|=k^n|A| ;; Order n. ;; determinant of k A equals k to the power n times determinant of A
Product ;; |AB|=|A||B| ;; Also the determinant of A′ equals that of A. ;; determinant of A B equals determinant of A times determinant of B
Cofactor ;; A_{ij}=(-1)^{i+j}M_{ij} ;; M = minor. ;; cofactor A i j equals minus 1 to the power i plus j, times minor M i j
Adjoint ;; A\,(\text{adj}\,A)=|A|\,I ;; Adjoint = transpose of the cofactor matrix. ;; A times adjoint A equals determinant of A times I
Determinant of the adjoint ;; |\text{adj}\,A|=|A|^{n-1} ;; Order n. ;; determinant of adjoint A equals determinant of A to the power n minus 1
Inverse ;; A^{-1}=\frac{1}{|A|}\,\text{adj}\,A ;; Only if the determinant is not zero. ;; A inverse equals 1 over determinant of A, times adjoint A
System of equations ;; AX=B\Rightarrow X=A^{-1}B ;; Unique solution when the determinant is not zero. ;; if A X equals B, then X equals A inverse B
# 12 | B | 5 | Continuity and differentiability
Continuity at a ;; \lim_{x\to a^-}f(x)=\lim_{x\to a^+}f(x)=f(a) ;; Left limit = right limit = value. ;; the left limit, the right limit and the value f of a are all equal
Chain rule ;; \frac{dy}{dx}=\frac{dy}{dt}\cdot\frac{dt}{dx} ;; Outside first, then inside.
Exponential and log ;; \frac{d}{dx}(e^x)=e^x,\quad\frac{d}{dx}(\ln x)=\frac1x ;; Also aˣ gives aˣ ln a.
Inverse sine and cosine ;; \frac{d}{dx}(\sin^{-1}x)=\frac{1}{\sqrt{1-x^2}} ;; Inverse cosine: same with a minus sign.
Inverse tangent ;; \frac{d}{dx}(\tan^{-1}x)=\frac{1}{1+x^2} ;; Inverse cotangent: same with a minus sign.
Other trigonometric functions ;; \begin{aligned}(\sec x)'&=\sec x\tan x\\(\cosec x)'&=-\cosec x\cot x\\(\cot x)'&=-\cosec^2x\end{aligned} ;; Those starting with co have a minus sign. ;; derivative of sec x is sec x tan x; of cosec x is minus cosec x cot x; of cot x is minus cosec squared x
Parametric form ;; \frac{dy}{dx}=\frac{dy/dt}{dx/dt} ;; dx/dt not zero. ;; d y by d x equals d y by d t, over d x by d t
Logarithmic differentiation ;; y=u^v\Rightarrow\frac{dy}{dx}=y\frac{d}{dx}(v\ln u) ;; For a function raised to a function. ;; if y equals u to the power v, d y by d x equals y times the derivative of v log u
Second derivative ;; \frac{d^2y}{dx^2}=\frac{d}{dx}\left(\frac{dy}{dx}\right) ;; Differentiate twice. ;; d squared y by d x squared equals the derivative of d y by d x
Mean value theorem ;; f'(c)=\frac{f(b)-f(a)}{b-a} ;; * Rolle: f(a) = f(b) gives f′(c) = 0.
# 12 | B | 6 | Application of derivatives
Rate of change ;; \frac{dy}{dt}=\frac{dy}{dx}\cdot\frac{dx}{dt} ;; Related rates.
Increasing and decreasing ;; f'(x)>0:\text{increasing},\quad f'(x)<0:\text{decreasing} ;; On an interval.
Critical point ;; f'(c)=0 ;; Or where f′ does not exist.
Second derivative test ;; f''(c)<0:\text{maximum},\quad f''(c)>0:\text{minimum} ;; When f′(c) = 0. If f″(c) = 0, use the first derivative test. ;; f double dash of c less than zero means maximum, greater than zero means minimum
Greatest value on an interval ;; \text{compare }f(a),\ f(b),\ f(c) ;; a, b = end points; c = critical points. ;; compare f at both end points and at each critical point
Tangent to a curve ;; y-y_1=f'(x_1)(x-x_1) ;; * Slope of the normal = −1/f′(x₁). ;; y minus y 1 equals f dash of x 1, times x minus x 1
# 12 | B | 7 | Integrals
Power rule ;; \int x^n\,dx=\frac{x^{n+1}}{n+1}+C ;; n not −1.
Reciprocal and exponential ;; \int\frac1x\,dx=\ln|x|+C,\quad\int e^x\,dx=e^x+C ;; aˣ gives aˣ ÷ ln a. ;; the integral of 1 over x is natural log of the size of x plus C, and the integral of e to the x is e to the x plus C
Sine and cosine ;; \int\sin x\,dx=-\cos x+C,\quad\int\cos x\,dx=\sin x+C ;; Note the minus sign.
Secant and cosecant squared ;; \int\sec^2x\,dx=\tan x+C,\quad\int\cosec^2x\,dx=-\cot x+C ;; Reverse of differentiation.
Tangent and cotangent ;; \int\tan x\,dx=\ln|\sec x|+C,\quad\int\cot x\,dx=\ln|\sin x|+C ;; By substitution. ;; the integral of tan x is natural log of sec x plus C, and the integral of cot x is natural log of sine x plus C
Secant ;; \int\sec x\,dx=\ln|\sec x+\tan x|+C ;; Cosecant: ln |cosec x − cot x|. ;; the integral of sec x is natural log of sec x plus tan x, plus C
Difference x² − a² ;; \int\frac{dx}{x^2-a^2}=\frac1{2a}\ln\left|\frac{x-a}{x+a}\right|+C ;; By partial fractions. ;; the integral of d x over x squared minus a squared equals 1 over 2 a, natural log of x minus a over x plus a, plus C
Difference a² − x² ;; \int\frac{dx}{a^2-x^2}=\frac1{2a}\ln\left|\frac{a+x}{a-x}\right|+C ;; Signs swap. ;; the integral of d x over a squared minus x squared equals 1 over 2 a, natural log of a plus x over a minus x, plus C
Sum x² + a² ;; \int\frac{dx}{x^2+a^2}=\frac1a\tan^{-1}\frac xa+C ;; Gives an inverse tangent.
Root of a² − x² below ;; \int\frac{dx}{\sqrt{a^2-x^2}}=\sin^{-1}\frac xa+C ;; Gives an inverse sine.
Root of x² ± a² below ;; \int\frac{dx}{\sqrt{x^2\pm a^2}}=\ln\left|x+\sqrt{x^2\pm a^2}\right|+C ;; Same pattern for both signs. ;; the integral of d x over the square root of x squared plus or minus a squared is natural log of x plus that same root, plus C
Integration by parts ;; \int uv\,dx=u\int v\,dx-\int\left(u'\int v\,dx\right)dx ;; Choose u by ILATE. ;; the integral of u v equals u times the integral of v, minus the integral of u dash times the integral of v
Exponential with a pair ;; \int e^x[f(x)+f'(x)]\,dx=e^xf(x)+C ;; Look for f and its derivative together. ;; the integral of e to the x times f of x plus f dash of x equals e to the x times f of x, plus C
Root of a² − x² ;; \int\sqrt{a^2-x^2}\,dx=\frac x2\sqrt{a^2-x^2}+\frac{a^2}2\sin^{-1}\frac xa+C ;; Useful for circle areas.
Root of x² ± a² ;; \begin{aligned}\int\sqrt{x^2\pm a^2}\,dx&=\frac x2\sqrt{x^2\pm a^2}\\&\pm\frac{a^2}2\ln\left|x+\sqrt{x^2\pm a^2}\right|+C\end{aligned} ;; Same sign throughout. ;; x over 2 times the root, plus or minus a squared over 2 times natural log of x plus the root, plus C
Definite integral ;; \int_a^bf(x)\,dx=F(b)-F(a) ;; F′ = f.
King property ;; \int_a^bf(x)\,dx=\int_a^bf(a+b-x)\,dx ;; From 0 to a: replace x by a − x.
Even and odd functions ;; \int_{-a}^{a}f(x)\,dx=\begin{cases}2\int_0^af(x)\,dx&\text{even}\\0&\text{odd}\end{cases} ;; Check f(−x) first. ;; from minus a to a, an even function gives twice the integral from 0 to a, and an odd function gives zero
# 12 | B | 8 | Application of integrals
Area under a curve ;; A=\int_a^by\,dx ;; Take the size if the curve is below the x axis.
Area beside the y axis ;; A=\int_c^dx\,dy ;; Horizontal strips.
Area of a circle ;; 4\int_0^r\sqrt{r^2-x^2}\,dx=\pi r^2 ;; Four quarter parts.
Area of an ellipse ;; A=\pi ab ;; a and b = half axes.
Area between two curves ;; \int_a^b[f(x)-g(x)]\,dx ;; * f above g. ;; the integral from a to b of f of x minus g of x
# 12 | B | 9 | Differential equations
Order and degree ;; \text{order}=\text{highest derivative},\quad\text{degree}=\text{its power} ;; Degree needs a polynomial in the derivatives.
Variables separable ;; \int\frac{dy}{h(y)}=\int g(x)\,dx+C ;; When dy/dx = g(x)h(y). ;; the integral of d y over h of y equals the integral of g of x d x, plus C
Homogeneous equation ;; y=vx,\quad\frac{dy}{dx}=v+x\frac{dv}{dx} ;; Use when dy/dx depends only on y/x.
Linear equation ;; \frac{dy}{dx}+Py=Q ;; P and Q are functions of x only.
Integrating factor ;; IF=e^{\int P\,dx} ;; For the linear equation. ;; integrating factor equals e to the power integral of P d x
Solution of the linear equation ;; y\times IF=\int(Q\times IF)\,dx+C ;; Put in the integrating factor. ;; y times the integrating factor equals the integral of Q times the integrating factor, plus C
# 12 | B | 10 | Vector algebra
Magnitude ;; |\vec a|=\sqrt{x^2+y^2+z^2} ;; Vector xi + yj + zk. ;; the size of vector a equals the square root of x squared plus y squared plus z squared
Unit vector ;; \hat a=\frac{\vec a}{|\vec a|} ;; Length 1. ;; a cap equals vector a over its size
Vector between two points ;; \vec{AB}=\vec b-\vec a ;; End minus start. ;; vector A B equals b minus a
Section formula ;; \vec r=\frac{m\vec b+n\vec a}{m+n} ;; Inside in the ratio m : n.
Dot product ;; \vec a\cdot\vec b=|\vec a||\vec b|\cos\theta=a_1b_1+a_2b_2+a_3b_3 ;; Zero when perpendicular. ;; a dot b equals size of a times size of b times cos theta, equals a 1 b 1 plus a 2 b 2 plus a 3 b 3
Projection ;; \frac{\vec a\cdot\vec b}{|\vec b|} ;; Of a on b. ;; a dot b over the size of b
Cross product ;; \vec a\times\vec b=|\vec a||\vec b|\sin\theta\,\hat n ;; Zero when parallel. ;; a cross b equals size of a times size of b times sine theta, along n cap
Cross product by components ;; \vec a\times\vec b=\begin{vmatrix}\hat i&\hat j&\hat k\\a_1&a_2&a_3\\b_1&b_2&b_3\end{vmatrix} ;; b × a has the opposite sign. ;; a cross b equals the determinant with rows i j k, a 1 a 2 a 3, and b 1 b 2 b 3
Area of a parallelogram ;; |\vec a\times\vec b| ;; Sides a and b. Triangle: half of this. ;; the size of a cross b
Area from diagonals ;; \tfrac12|\vec{d_1}\times\vec{d_2}| ;; Parallelogram with diagonals d₁ and d₂. ;; half the size of d 1 cross d 2
Scalar triple product ;; [\vec a\ \vec b\ \vec c]=\vec a\cdot(\vec b\times\vec c) ;; * Volume of the box. Zero: coplanar. ;; a dot b cross c
# 12 | B | 11 | Three dimensional geometry
Direction cosines ;; l^2+m^2+n^2=1 ;; l, m, n = cosines of angles with the axes.
From direction ratios ;; l=\frac{a}{\sqrt{a^2+b^2+c^2}} ;; Same for m and n, with b and c on top.
Line, vector form ;; \vec r=\vec a+\lambda\vec b ;; Through a, parallel to b.
Line, Cartesian form ;; \frac{x-x_1}a=\frac{y-y_1}b=\frac{z-z_1}c ;; a, b, c = direction ratios.
Angle between two lines ;; \cos\theta=\frac{|\vec{b_1}\cdot\vec{b_2}|}{|\vec{b_1}||\vec{b_2}|} ;; Perpendicular: dot product is zero. ;; cos theta equals the size of b 1 dot b 2, over size of b 1 times size of b 2
Shortest distance, skew lines ;; d=\left|\frac{(\vec{b_1}\times\vec{b_2})\cdot(\vec{a_2}-\vec{a_1})}{|\vec{b_1}\times\vec{b_2}|}\right| ;; Zero means the lines meet. ;; d equals b 1 cross b 2, dot a 2 minus a 1, over the size of b 1 cross b 2
Distance between parallel lines ;; d=\left|\frac{\vec b\times(\vec{a_2}-\vec{a_1})}{|\vec b|}\right| ;; Same direction b. ;; d equals the size of b cross a 2 minus a 1, over the size of b
# 12 | B | 12 | Linear programming
Objective function ;; Z=ax+by ;; To be made greatest or least.
Constraints ;; x\ge0,\quad y\ge0 ;; Together with the given inequalities.
Corner point rule ;; \text{best value lies at a corner} ;; Work out Z at every corner of the feasible region.
Unbounded region ;; ax+by>M ;; Maximum M holds only if this half plane misses the region.
# 12 | B | 13 | Probability
Conditional probability ;; P(A\mid B)=\frac{P(A\cap B)}{P(B)} ;; P(B) not zero.
Multiplication rule ;; P(A\cap B)=P(A)\,P(B\mid A) ;; Any two events.
Independent events ;; P(A\cap B)=P(A)\,P(B) ;; Then P(A | B) = P(A).
At least one of two ;; 1-P(A')\,P(B') ;; Independent events. ;; 1 minus P of not A times P of not B
Total probability ;; P(A)=\sum P(E_i)\,P(A\mid E_i) ;; The E events split the sample space.
Bayes' theorem ;; P(E_i\mid A)=\frac{P(E_i)\,P(A\mid E_i)}{\sum P(E_j)\,P(A\mid E_j)} ;; Finds the cause from the result. ;; P of E i given A equals P of E i times P of A given E i, over the total probability of A
Mean of a random variable ;; E(X)=\sum x_ip_i ;; All probabilities add to 1. ;; E of X equals the sum of x times p
Variance ;; Var(X)=E(X^2)-[E(X)]^2 ;; * Standard deviation = its square root. ;; variance of X equals E of X squared, minus the square of E of X
Binomial distribution ;; P(X=r)={}^nC_r\,p^rq^{n-r} ;; * q = 1 − p. Mean np, variance npq. ;; probability of r successes equals n C r, p to the power r, q to the power n minus r
`;
