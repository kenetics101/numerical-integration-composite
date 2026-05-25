"use client"

import { MathJax } from "better-react-mathjax"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function MathDiscussion() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Introduction</CardTitle>
        </CardHeader>
        <CardContent className="prose prose-slate dark:prose-invert max-w-none">
          <p>
            The <strong>Composite Simpson&apos;s 3/8 Rule</strong> is a numerical integration technique used to approximate the definite integral of a function. It is based on approximating the integrand using cubic (third-degree) polynomial interpolation over subintervals.
          </p>
          <p>
            This method is particularly useful when the number of subintervals is a multiple of 3, and it generally provides more accurate results than the Trapezoidal Rule for smooth functions.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>The Basic Simpson&apos;s 3/8 Rule</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p>
            For a single application over the interval [a, b], the Simpson&apos;s 3/8 rule approximates the integral as:
          </p>
          <div className="bg-muted p-4 rounded-lg overflow-x-auto">
            <MathJax>
              {"$$\\int_a^b f(x)\\,dx \\approx \\frac{3h}{8}\\left[f(x_0) + 3f(x_1) + 3f(x_2) + f(x_3)\\right]$$"}
            </MathJax>
          </div>
          <p>
            where <MathJax inline>{"$h = \\frac{b-a}{3}$"}</MathJax> and the four equally spaced points are:
          </p>
          <div className="bg-muted p-4 rounded-lg overflow-x-auto">
            <MathJax>
              {"$$x_0 = a, \\quad x_1 = a + h, \\quad x_2 = a + 2h, \\quad x_3 = b$$"}
            </MathJax>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>The Composite Simpson&apos;s 3/8 Rule</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p>
            To improve accuracy, we divide the interval [a, b] into <MathJax inline>{"$n$"}</MathJax> subintervals, where <MathJax inline>{"$n$"}</MathJax> must be a <strong>multiple of 3</strong>. The step size becomes:
          </p>
          <div className="bg-muted p-4 rounded-lg overflow-x-auto">
            <MathJax>
              {"$$h = \\frac{b - a}{n}$$"}
            </MathJax>
          </div>
          <p>
            The composite formula is:
          </p>
          <div className="bg-primary/10 p-6 rounded-lg border-2 border-primary/30 overflow-x-auto">
            <MathJax>
              {"$$\\int_a^b f(x)\\,dx \\approx \\frac{3h}{8}\\left[f(x_0) + 3\\sum_{i=1,4,7,...}^{n-2}\\left(f(x_i) + f(x_{i+1})\\right) + 2\\sum_{j=3,6,9,...}^{n-3}f(x_j) + f(x_n)\\right]$$"}
            </MathJax>
          </div>
          <p className="mt-4">
            This can also be written more explicitly as:
          </p>
          <div className="bg-primary/10 p-6 rounded-lg border-2 border-primary/30 overflow-x-auto">
            <MathJax>
              {"$$\\int_a^b f(x)\\,dx \\approx \\frac{3h}{8}\\Bigg[f(x_0) + f(x_n) + 3\\sum_{\\substack{i=1 \\\\ i \\not\\equiv 0 \\pmod{3}}}^{n-1} f(x_i) + 2\\sum_{\\substack{j=3,6,9,...}}^{n-3} f(x_j)\\Bigg]$$"}
            </MathJax>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Step-by-Step Procedure</CardTitle>
        </CardHeader>
        <CardContent>
          <ol className="list-decimal list-inside space-y-3">
            <li>
              <strong>Determine the number of subintervals n</strong>: Choose <MathJax inline>{"$n$"}</MathJax> such that it is a multiple of 3.
            </li>
            <li>
              <strong>Calculate the step size h</strong>: <MathJax inline>{"$h = \\frac{b - a}{n}$"}</MathJax>
            </li>
            <li>
              <strong>Generate the nodes</strong>: Calculate <MathJax inline>{"$x_i = a + ih$"}</MathJax> for <MathJax inline>{"$i = 0, 1, 2, ..., n$"}</MathJax>
            </li>
            <li>
              <strong>Evaluate the function</strong>: Calculate <MathJax inline>{"$f(x_i)$"}</MathJax> at each node
            </li>
            <li>
              <strong>Apply the formula</strong>: Group the function values according to their coefficients (1, 3, 3, 2, 3, 3, 2, ..., 3, 3, 1)
            </li>
            <li>
              <strong>Compute the result</strong>: Multiply the sum by <MathJax inline>{"$\\frac{3h}{8}$"}</MathJax>
            </li>
          </ol>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Coefficient Pattern</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p>
            The coefficients in the Composite Simpson&apos;s 3/8 rule follow a specific pattern:
          </p>
          <div className="bg-muted p-4 rounded-lg overflow-x-auto">
            <MathJax>
              {"$$\\text{Coefficients: } 1, 3, 3, 2, 3, 3, 2, 3, 3, 2, ..., 3, 3, 1$$"}
            </MathJax>
          </div>
          <ul className="list-disc list-inside space-y-2 mt-4">
            <li>First and last points have coefficient <strong>1</strong></li>
            <li>Points at positions divisible by 3 (except endpoints) have coefficient <strong>2</strong></li>
            <li>All other interior points have coefficient <strong>3</strong></li>
          </ul>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Error Analysis</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p>
            The truncation error for the Composite Simpson&apos;s 3/8 rule is:
          </p>
          <div className="bg-muted p-4 rounded-lg overflow-x-auto">
            <MathJax>
              {"$$E = -\\frac{3h^5}{80}f^{(4)}(\\xi) \\cdot \\frac{n}{3} = -\\frac{(b-a)h^4}{80}f^{(4)}(\\xi)$$"}
            </MathJax>
          </div>
          <p>
            where <MathJax inline>{"$\\xi$"}</MathJax> is some point in <MathJax inline>{"$[a, b]$"}</MathJax>. This shows that the method has <strong>fourth-order accuracy</strong> (<MathJax inline>{"$O(h^4)$"}</MathJax>), meaning the error decreases by a factor of 16 when the step size is halved.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Comparison with Simpson&apos;s 1/3 Rule</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-muted">
                  <th className="border border-border p-3 text-left">Feature</th>
                  <th className="border border-border p-3 text-left">Simpson&apos;s 1/3 Rule</th>
                  <th className="border border-border p-3 text-left">Simpson&apos;s 3/8 Rule</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-border p-3">Polynomial degree</td>
                  <td className="border border-border p-3">Quadratic (2nd degree)</td>
                  <td className="border border-border p-3">Cubic (3rd degree)</td>
                </tr>
                <tr>
                  <td className="border border-border p-3">Points per segment</td>
                  <td className="border border-border p-3">3 points</td>
                  <td className="border border-border p-3">4 points</td>
                </tr>
                <tr>
                  <td className="border border-border p-3">n must be multiple of</td>
                  <td className="border border-border p-3">2</td>
                  <td className="border border-border p-3">3</td>
                </tr>
                <tr>
                  <td className="border border-border p-3">Error order</td>
                  <td className="border border-border p-3"><MathJax inline>{"$O(h^4)$"}</MathJax></td>
                  <td className="border border-border p-3"><MathJax inline>{"$O(h^4)$"}</MathJax></td>
                </tr>
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
