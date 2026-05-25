"use client"

import { useState } from "react"
import { MathJax } from "better-react-mathjax"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

type FunctionType = "x^2" | "x^3" | "e^x" | "sin(x)" | "cos(x)" | "1/x" | "sqrt(x)" | "ln(x)" | "custom"

interface CalculationResult {
  h: number
  nodes: { i: number; x: number; fx: number; coefficient: number }[]
  sum: number
  integral: number
  formula: string
}

// Function evaluator
function evaluateFunction(funcType: FunctionType, x: number, customFunc?: string): number {
  switch (funcType) {
    case "x^2":
      return x * x
    case "x^3":
      return x * x * x
    case "e^x":
      return Math.exp(x)
    case "sin(x)":
      return Math.sin(x)
    case "cos(x)":
      return Math.cos(x)
    case "1/x":
      if (x === 0) throw new Error("Division by zero")
      return 1 / x
    case "sqrt(x)":
      if (x < 0) throw new Error("Square root of negative number")
      return Math.sqrt(x)
    case "ln(x)":
      if (x <= 0) throw new Error("Logarithm of non-positive number")
      return Math.log(x)
    case "custom":
      if (!customFunc) throw new Error("Custom function not provided")
      try {
        // Safe evaluation using Function constructor with limited scope
        const safeEval = new Function("x", "Math", `return ${customFunc}`)
        return safeEval(x, Math)
      } catch {
        throw new Error("Invalid custom function")
      }
    default:
      throw new Error("Unknown function type")
  }
}

// Get coefficient for index i with n subintervals
function getCoefficient(i: number, n: number): number {
  if (i === 0 || i === n) return 1
  if (i % 3 === 0) return 2
  return 3
}

// Composite Simpson's 3/8 Rule calculation
function calculateSimpson38(
  funcType: FunctionType,
  a: number,
  b: number,
  n: number,
  customFunc?: string
): CalculationResult {
  if (n % 3 !== 0) {
    throw new Error("Number of subintervals must be a multiple of 3")
  }

  const h = (b - a) / n
  const nodes: { i: number; x: number; fx: number; coefficient: number }[] = []
  let sum = 0

  for (let i = 0; i <= n; i++) {
    const x = a + i * h
    const fx = evaluateFunction(funcType, x, customFunc)
    const coefficient = getCoefficient(i, n)
    nodes.push({ i, x, fx, coefficient })
    sum += coefficient * fx
  }

  const integral = (3 * h / 8) * sum

  const funcStr = funcType === "custom" ? customFunc || "f(x)" : funcType
  const formula = `∫[${a}, ${b}] ${funcStr} dx ≈ (3×${h.toFixed(6)}/8) × ${sum.toFixed(6)} = ${integral.toFixed(6)}`

  return { h, nodes, sum, integral, formula }
}

export function Calculator() {
  const [funcType, setFuncType] = useState<FunctionType>("x^2")
  const [customFunc, setCustomFunc] = useState("")
  const [a, setA] = useState("0")
  const [b, setB] = useState("3")
  const [n, setN] = useState("6")
  const [result, setResult] = useState<CalculationResult | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleCalculate = () => {
    setError(null)
    setResult(null)

    try {
      const aNum = parseFloat(a)
      const bNum = parseFloat(b)
      const nNum = parseInt(n)

      if (isNaN(aNum) || isNaN(bNum) || isNaN(nNum)) {
        throw new Error("Please enter valid numbers")
      }

      if (aNum >= bNum) {
        throw new Error("Lower bound must be less than upper bound")
      }

      if (nNum <= 0) {
        throw new Error("Number of subintervals must be positive")
      }

      if (nNum % 3 !== 0) {
        throw new Error("Number of subintervals must be a multiple of 3 (e.g., 3, 6, 9, 12, ...)")
      }

      const calcResult = calculateSimpson38(funcType, aNum, bNum, nNum, customFunc)
      setResult(calcResult)
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred")
    }
  }

  const handleClear = () => {
    setResult(null)
    setError(null)
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Interactive Calculator</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Function Selection */}
          <div className="space-y-2">
            <Label htmlFor="function">Select Function f(x)</Label>
            <Select value={funcType} onValueChange={(value) => setFuncType(value as FunctionType)}>
              <SelectTrigger id="function">
                <SelectValue placeholder="Select a function" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="x^2">f(x) = x²</SelectItem>
                <SelectItem value="x^3">f(x) = x³</SelectItem>
                <SelectItem value="e^x">f(x) = eˣ</SelectItem>
                <SelectItem value="sin(x)">f(x) = sin(x)</SelectItem>
                <SelectItem value="cos(x)">f(x) = cos(x)</SelectItem>
                <SelectItem value="1/x">f(x) = 1/x</SelectItem>
                <SelectItem value="sqrt(x)">f(x) = √x</SelectItem>
                <SelectItem value="ln(x)">f(x) = ln(x)</SelectItem>
                <SelectItem value="custom">Custom function</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Custom Function Input */}
          {funcType === "custom" && (
            <div className="space-y-2">
              <Label htmlFor="customFunc">Custom Function (use JavaScript syntax)</Label>
              <Input
                id="customFunc"
                value={customFunc}
                onChange={(e) => setCustomFunc(e.target.value)}
                placeholder="e.g., Math.pow(x, 2) + 2*x + 1"
              />
              <p className="text-sm text-muted-foreground">
                Use &apos;x&apos; as the variable. Available: Math.sin, Math.cos, Math.exp, Math.log, Math.sqrt, Math.pow, etc.
              </p>
            </div>
          )}

          {/* Integration Bounds */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="a">Lower Bound (a)</Label>
              <Input
                id="a"
                type="number"
                value={a}
                onChange={(e) => setA(e.target.value)}
                step="any"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="b">Upper Bound (b)</Label>
              <Input
                id="b"
                type="number"
                value={b}
                onChange={(e) => setB(e.target.value)}
                step="any"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="n">Subintervals (n)</Label>
              <Input
                id="n"
                type="number"
                value={n}
                onChange={(e) => setN(e.target.value)}
                min="3"
                step="3"
              />
              <p className="text-xs text-muted-foreground">Must be a multiple of 3</p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4">
            <Button onClick={handleCalculate} className="flex-1">
              Calculate
            </Button>
            <Button onClick={handleClear} variant="outline">
              Clear
            </Button>
          </div>

          {/* Error Display */}
          {error && (
            <div className="bg-red-100 dark:bg-red-900/30 border border-red-300 dark:border-red-700 text-red-700 dark:text-red-300 p-4 rounded-lg">
              <strong>Error:</strong> {error}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Results */}
      {result && (
        <>
          <Card>
            <CardHeader className="bg-primary/10">
              <CardTitle>Calculation Steps</CardTitle>
            </CardHeader>
            <CardContent className="pt-6 space-y-6">
              {/* Step 1: Parameters */}
              <div>
                <h4 className="font-semibold text-lg mb-3 text-primary">Step 1: Parameters</h4>
                <div className="bg-muted p-4 rounded-lg overflow-x-auto">
                  <MathJax>
                    {`$$a = ${a}, \\quad b = ${b}, \\quad n = ${n}$$`}
                  </MathJax>
                </div>
              </div>

              {/* Step 2: Step Size */}
              <div>
                <h4 className="font-semibold text-lg mb-3 text-primary">Step 2: Step Size</h4>
                <div className="bg-muted p-4 rounded-lg overflow-x-auto">
                  <MathJax>
                    {`$$h = \\frac{b - a}{n} = \\frac{${b} - ${a}}{${n}} = ${result.h.toFixed(6)}$$`}
                  </MathJax>
                </div>
              </div>

              {/* Step 3: Nodes Table */}
              <div>
                <h4 className="font-semibold text-lg mb-3 text-primary">Step 3: Function Values</h4>
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse text-sm">
                    <thead>
                      <tr className="bg-muted">
                        <th className="border border-border p-2">i</th>
                        <th className="border border-border p-2"><MathJax inline>{"$x_i$"}</MathJax></th>
                        <th className="border border-border p-2"><MathJax inline>{"$f(x_i)$"}</MathJax></th>
                        <th className="border border-border p-2">Coefficient</th>
                        <th className="border border-border p-2"><MathJax inline>{"$c_i \\cdot f(x_i)$"}</MathJax></th>
                      </tr>
                    </thead>
                    <tbody>
                      {result.nodes.map((node) => (
                        <tr key={node.i}>
                          <td className="border border-border p-2 text-center">{node.i}</td>
                          <td className="border border-border p-2 text-center">{node.x.toFixed(6)}</td>
                          <td className="border border-border p-2 text-center">{node.fx.toFixed(6)}</td>
                          <td className="border border-border p-2 text-center">{node.coefficient}</td>
                          <td className="border border-border p-2 text-center">
                            {(node.coefficient * node.fx).toFixed(6)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                    <tfoot>
                      <tr className="bg-muted font-semibold">
                        <td colSpan={4} className="border border-border p-2 text-right">Sum:</td>
                        <td className="border border-border p-2 text-center">{result.sum.toFixed(6)}</td>
                      </tr>
                    </tfoot>
                  </table>
                </div>
              </div>

              {/* Step 4: Final Calculation */}
              <div>
                <h4 className="font-semibold text-lg mb-3 text-primary">Step 4: Apply Formula</h4>
                <div className="bg-muted p-4 rounded-lg space-y-4 overflow-x-auto">
                  <MathJax>
                    {`$$I \\approx \\frac{3h}{8} \\times \\text{Sum} = \\frac{3 \\times ${result.h.toFixed(6)}}{8} \\times ${result.sum.toFixed(6)}$$`}
                  </MathJax>
                  <MathJax>
                    {`$$I \\approx ${((3 * result.h) / 8).toFixed(6)} \\times ${result.sum.toFixed(6)} = ${result.integral.toFixed(6)}$$`}
                  </MathJax>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Final Result */}
          <Card className="border-2 border-primary">
            <CardHeader className="bg-primary text-primary-foreground">
              <CardTitle>Final Result</CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-lg mb-4">Using Composite Simpson&apos;s 3/8 Rule with n = {n} subintervals:</p>
                <div className="bg-primary/10 p-6 rounded-lg overflow-x-auto">
                  <MathJax>
                    {`$$\\int_{${a}}^{${b}} f(x)\\,dx \\approx \\boxed{${result.integral.toFixed(6)}}$$`}
                  </MathJax>
                </div>
              </div>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  )
}
