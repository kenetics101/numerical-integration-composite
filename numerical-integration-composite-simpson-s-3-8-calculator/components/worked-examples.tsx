"use client"

import { MathJax } from "better-react-mathjax"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function WorkedExamples() {
  return (
    <div className="space-y-8">
      {/* Example 1 */}
      <Card>
        <CardHeader className="bg-primary/10">
          <CardTitle className="text-xl">
            Example 1: Polynomial Function
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-6 space-y-6">
          <div className="bg-muted p-4 rounded-lg">
            <p className="font-semibold mb-2">Problem:</p>
            <p>
              Use the Composite Simpson&apos;s 3/8 rule with <MathJax inline>{"$n = 6$"}</MathJax> subintervals to approximate:
            </p>
            <div className="mt-2 overflow-x-auto">
              <MathJax>{"$$\\int_0^3 x^2\\,dx$$"}</MathJax>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-3 text-primary">Step 1: Identify the parameters</h4>
            <ul className="list-disc list-inside space-y-1 ml-4">
              <li><MathJax inline>{"$f(x) = x^2$"}</MathJax></li>
              <li><MathJax inline>{"$a = 0$"}</MathJax></li>
              <li><MathJax inline>{"$b = 3$"}</MathJax></li>
              <li><MathJax inline>{"$n = 6$"}</MathJax> (which is a multiple of 3 ✓)</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-3 text-primary">Step 2: Calculate the step size h</h4>
            <div className="bg-muted p-4 rounded-lg overflow-x-auto">
              <MathJax>{"$$h = \\frac{b - a}{n} = \\frac{3 - 0}{6} = \\frac{3}{6} = 0.5$$"}</MathJax>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-3 text-primary">Step 3: Generate the nodes</h4>
            <p className="mb-2">Calculate <MathJax inline>{"$x_i = a + ih$"}</MathJax> for <MathJax inline>{"$i = 0, 1, 2, ..., 6$"}</MathJax>:</p>
            <div className="bg-muted p-4 rounded-lg overflow-x-auto">
              <MathJax>
                {"$$\\begin{align*} x_0 &= 0 + 0(0.5) = 0 \\\\ x_1 &= 0 + 1(0.5) = 0.5 \\\\ x_2 &= 0 + 2(0.5) = 1.0 \\\\ x_3 &= 0 + 3(0.5) = 1.5 \\\\ x_4 &= 0 + 4(0.5) = 2.0 \\\\ x_5 &= 0 + 5(0.5) = 2.5 \\\\ x_6 &= 0 + 6(0.5) = 3.0 \\end{align*}$$"}
              </MathJax>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-3 text-primary">Step 4: Evaluate the function at each node</h4>
            <p className="mb-2">Calculate <MathJax inline>{"$f(x_i) = x_i^2$"}</MathJax>:</p>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-muted">
                    <th className="border border-border p-2">i</th>
                    <th className="border border-border p-2"><MathJax inline>{"$x_i$"}</MathJax></th>
                    <th className="border border-border p-2"><MathJax inline>{"$f(x_i) = x_i^2$"}</MathJax></th>
                    <th className="border border-border p-2">Coefficient</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-border p-2 text-center">0</td>
                    <td className="border border-border p-2 text-center">0</td>
                    <td className="border border-border p-2 text-center">0</td>
                    <td className="border border-border p-2 text-center">1</td>
                  </tr>
                  <tr>
                    <td className="border border-border p-2 text-center">1</td>
                    <td className="border border-border p-2 text-center">0.5</td>
                    <td className="border border-border p-2 text-center">0.25</td>
                    <td className="border border-border p-2 text-center">3</td>
                  </tr>
                  <tr>
                    <td className="border border-border p-2 text-center">2</td>
                    <td className="border border-border p-2 text-center">1.0</td>
                    <td className="border border-border p-2 text-center">1.00</td>
                    <td className="border border-border p-2 text-center">3</td>
                  </tr>
                  <tr>
                    <td className="border border-border p-2 text-center">3</td>
                    <td className="border border-border p-2 text-center">1.5</td>
                    <td className="border border-border p-2 text-center">2.25</td>
                    <td className="border border-border p-2 text-center">2</td>
                  </tr>
                  <tr>
                    <td className="border border-border p-2 text-center">4</td>
                    <td className="border border-border p-2 text-center">2.0</td>
                    <td className="border border-border p-2 text-center">4.00</td>
                    <td className="border border-border p-2 text-center">3</td>
                  </tr>
                  <tr>
                    <td className="border border-border p-2 text-center">5</td>
                    <td className="border border-border p-2 text-center">2.5</td>
                    <td className="border border-border p-2 text-center">6.25</td>
                    <td className="border border-border p-2 text-center">3</td>
                  </tr>
                  <tr>
                    <td className="border border-border p-2 text-center">6</td>
                    <td className="border border-border p-2 text-center">3.0</td>
                    <td className="border border-border p-2 text-center">9.00</td>
                    <td className="border border-border p-2 text-center">1</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-3 text-primary">Step 5: Apply the Composite Simpson&apos;s 3/8 formula</h4>
            <div className="bg-muted p-4 rounded-lg space-y-4 overflow-x-auto">
              <MathJax>
                {"$$I \\approx \\frac{3h}{8}\\left[f(x_0) + 3f(x_1) + 3f(x_2) + 2f(x_3) + 3f(x_4) + 3f(x_5) + f(x_6)\\right]$$"}
              </MathJax>
              <MathJax>
                {"$$I \\approx \\frac{3(0.5)}{8}\\left[0 + 3(0.25) + 3(1.00) + 2(2.25) + 3(4.00) + 3(6.25) + 9\\right]$$"}
              </MathJax>
              <MathJax>
                {"$$I \\approx \\frac{1.5}{8}\\left[0 + 0.75 + 3.00 + 4.50 + 12.00 + 18.75 + 9\\right]$$"}
              </MathJax>
              <MathJax>
                {"$$I \\approx 0.1875 \\times 48 = 9$$"}
              </MathJax>
            </div>
          </div>

          <div className="bg-green-100 dark:bg-green-900/30 p-4 rounded-lg border border-green-300 dark:border-green-700">
            <h4 className="font-semibold text-lg mb-2">Result and Verification</h4>
            <p><strong>Approximate value:</strong> <MathJax inline>{"$I \\approx 9$"}</MathJax></p>
            <p className="mt-2"><strong>Exact value:</strong></p>
            <div className="overflow-x-auto">
              <MathJax>
                {"$$\\int_0^3 x^2\\,dx = \\left[\\frac{x^3}{3}\\right]_0^3 = \\frac{27}{3} - 0 = 9$$"}
              </MathJax>
            </div>
            <p className="mt-2 text-green-700 dark:text-green-300">
              <strong>Error = |9 - 9| = 0</strong> (The method gives the exact answer for polynomials of degree ≤ 3!)
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Example 2 */}
      <Card>
        <CardHeader className="bg-primary/10">
          <CardTitle className="text-xl">
            Example 2: Exponential Function
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-6 space-y-6">
          <div className="bg-muted p-4 rounded-lg">
            <p className="font-semibold mb-2">Problem:</p>
            <p>
              Use the Composite Simpson&apos;s 3/8 rule with <MathJax inline>{"$n = 3$"}</MathJax> subintervals to approximate:
            </p>
            <div className="mt-2 overflow-x-auto">
              <MathJax>{"$$\\int_0^1 e^x\\,dx$$"}</MathJax>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-3 text-primary">Step 1: Identify the parameters</h4>
            <ul className="list-disc list-inside space-y-1 ml-4">
              <li><MathJax inline>{"$f(x) = e^x$"}</MathJax></li>
              <li><MathJax inline>{"$a = 0$"}</MathJax></li>
              <li><MathJax inline>{"$b = 1$"}</MathJax></li>
              <li><MathJax inline>{"$n = 3$"}</MathJax> (which is a multiple of 3 ✓)</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-3 text-primary">Step 2: Calculate the step size h</h4>
            <div className="bg-muted p-4 rounded-lg overflow-x-auto">
              <MathJax>{"$$h = \\frac{b - a}{n} = \\frac{1 - 0}{3} = \\frac{1}{3} \\approx 0.333333$$"}</MathJax>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-3 text-primary">Step 3: Generate the nodes</h4>
            <p className="mb-2">Calculate <MathJax inline>{"$x_i = a + ih$"}</MathJax> for <MathJax inline>{"$i = 0, 1, 2, 3$"}</MathJax>:</p>
            <div className="bg-muted p-4 rounded-lg overflow-x-auto">
              <MathJax>
                {"$$\\begin{align*} x_0 &= 0 + 0 \\cdot \\frac{1}{3} = 0 \\\\ x_1 &= 0 + 1 \\cdot \\frac{1}{3} = \\frac{1}{3} \\approx 0.333333 \\\\ x_2 &= 0 + 2 \\cdot \\frac{1}{3} = \\frac{2}{3} \\approx 0.666667 \\\\ x_3 &= 0 + 3 \\cdot \\frac{1}{3} = 1 \\end{align*}$$"}
              </MathJax>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-3 text-primary">Step 4: Evaluate the function at each node</h4>
            <p className="mb-2">Calculate <MathJax inline>{"$f(x_i) = e^{x_i}$"}</MathJax>:</p>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-muted">
                    <th className="border border-border p-2">i</th>
                    <th className="border border-border p-2"><MathJax inline>{"$x_i$"}</MathJax></th>
                    <th className="border border-border p-2"><MathJax inline>{"$f(x_i) = e^{x_i}$"}</MathJax></th>
                    <th className="border border-border p-2">Coefficient</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-border p-2 text-center">0</td>
                    <td className="border border-border p-2 text-center">0</td>
                    <td className="border border-border p-2 text-center"><MathJax inline>{"$e^0 = 1$"}</MathJax></td>
                    <td className="border border-border p-2 text-center">1</td>
                  </tr>
                  <tr>
                    <td className="border border-border p-2 text-center">1</td>
                    <td className="border border-border p-2 text-center">1/3 ≈ 0.333333</td>
                    <td className="border border-border p-2 text-center"><MathJax inline>{"$e^{1/3} \\approx 1.395612$"}</MathJax></td>
                    <td className="border border-border p-2 text-center">3</td>
                  </tr>
                  <tr>
                    <td className="border border-border p-2 text-center">2</td>
                    <td className="border border-border p-2 text-center">2/3 ≈ 0.666667</td>
                    <td className="border border-border p-2 text-center"><MathJax inline>{"$e^{2/3} \\approx 1.947734$"}</MathJax></td>
                    <td className="border border-border p-2 text-center">3</td>
                  </tr>
                  <tr>
                    <td className="border border-border p-2 text-center">3</td>
                    <td className="border border-border p-2 text-center">1</td>
                    <td className="border border-border p-2 text-center"><MathJax inline>{"$e^1 \\approx 2.718282$"}</MathJax></td>
                    <td className="border border-border p-2 text-center">1</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-3 text-primary">Step 5: Apply the Composite Simpson&apos;s 3/8 formula</h4>
            <p className="mb-2">For n = 3, we have a single application of Simpson&apos;s 3/8 rule:</p>
            <div className="bg-muted p-4 rounded-lg space-y-4 overflow-x-auto">
              <MathJax>
                {"$$I \\approx \\frac{3h}{8}\\left[f(x_0) + 3f(x_1) + 3f(x_2) + f(x_3)\\right]$$"}
              </MathJax>
              <MathJax>
                {"$$I \\approx \\frac{3 \\cdot \\frac{1}{3}}{8}\\left[1 + 3(1.395612) + 3(1.947734) + 2.718282\\right]$$"}
              </MathJax>
              <MathJax>
                {"$$I \\approx \\frac{1}{8}\\left[1 + 4.186836 + 5.843202 + 2.718282\\right]$$"}
              </MathJax>
              <MathJax>
                {"$$I \\approx \\frac{1}{8} \\times 13.74832 = 1.718540$$"}
              </MathJax>
            </div>
          </div>

          <div className="bg-green-100 dark:bg-green-900/30 p-4 rounded-lg border border-green-300 dark:border-green-700">
            <h4 className="font-semibold text-lg mb-2">Result and Verification</h4>
            <p><strong>Approximate value:</strong> <MathJax inline>{"$I \\approx 1.718540$"}</MathJax></p>
            <p className="mt-2"><strong>Exact value:</strong></p>
            <div className="overflow-x-auto">
              <MathJax>
                {"$$\\int_0^1 e^x\\,dx = \\left[e^x\\right]_0^1 = e^1 - e^0 = e - 1 \\approx 1.718282$$"}
              </MathJax>
            </div>
            <p className="mt-2">
              <strong>Absolute Error = |1.718540 - 1.718282| ≈ 0.000258</strong>
            </p>
            <p className="text-green-700 dark:text-green-300">
              <strong>Relative Error ≈ 0.015%</strong> (Excellent approximation with just 3 subintervals!)
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
