import { useState, useEffect, useRef } from "react";
import { ArrowLeft, Play, Square, Trash2 } from "lucide-react";
import { loadPyodide } from "@/lib/pyodide-loader";

interface PythonRunnerProps {
  code: string;
  onBack: () => void;
}

export default function PythonRunner({ code, onBack }: PythonRunnerProps) {
  const [output, setOutput] = useState<string[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const [pyodideReady, setPyodideReady] = useState(false);
  const [currentInput, setCurrentInput] = useState("");
  const [waitingForInput, setWaitingForInput] = useState(false);
  const outputRef = useRef<HTMLDivElement>(null);
  const pyodideRef = useRef<any>(null);
  const inputResolverRef = useRef<((value: string) => void) | null>(null);

  useEffect(() => {
    initializePyodide();
  }, []);

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [output]);

  const initializePyodide = async () => {
    try {
      setOutput(prev => [...prev, "🐍 Loading Python environment..."]);
      pyodideRef.current = await loadPyodide();
      
      // Set up custom input/output functions
      pyodideRef.current.runPython(`
import sys
from io import StringIO

class CustomOutput:
    def __init__(self, callback):
        self.callback = callback
        
    def write(self, text):
        if text.strip():
            self.callback(text)
            
    def flush(self):
        pass

class CustomInput:
    def __init__(self, callback):
        self.callback = callback
        
    def __call__(self, prompt=""):
        return self.callback(prompt)

# Store original functions
_original_print = print
_original_input = input

def setup_io(output_callback, input_callback):
    global print, input
    
    def custom_print(*args, **kwargs):
        import io
        f = io.StringIO()
        _original_print(*args, file=f, **kwargs)
        output_callback(f.getvalue())
    
    print = custom_print
    input = input_callback
      `);

      setPyodideReady(true);
      setOutput(prev => [...prev, "✅ Python environment ready!"]);
    } catch (error) {
      setOutput(prev => [...prev, `❌ Error loading Python: ${error}`]);
    }
  };

  const handleOutput = (text: string) => {
    setOutput(prev => [...prev, text]);
  };

  const handleInputRequest = (prompt: string): Promise<string> => {
    return new Promise((resolve) => {
      setOutput(prev => [...prev, prompt]);
      setWaitingForInput(true);
      inputResolverRef.current = resolve;
    });
  };

  const handleInputSubmit = () => {
    if (inputResolverRef.current && waitingForInput) {
      inputResolverRef.current(currentInput);
      setOutput(prev => [...prev, `> ${currentInput}`]);
      setCurrentInput("");
      setWaitingForInput(false);
      inputResolverRef.current = null;
    }
  };

  const runCode = async () => {
    if (!pyodideReady || !pyodideRef.current) {
      setOutput(prev => [...prev, "❌ Python environment not ready"]);
      return;
    }

    setIsRunning(true);
    setOutput(prev => [...prev, "🚀 Running code...", "---"]);

    try {
      // Set up I/O callbacks
      pyodideRef.current.globals.set("output_callback", handleOutput);
      pyodideRef.current.globals.set("input_callback", handleInputRequest);
      
      pyodideRef.current.runPython("setup_io(output_callback, input_callback)");

      // Prepare the code for execution
      const wrappedCode = `
try:
${code.split('\n').map(line => '    ' + line).join('\n')}
except Exception as e:
    print(f"❌ Error: {e}")
      `;

      await pyodideRef.current.runPythonAsync(wrappedCode);
      setOutput(prev => [...prev, "---", "✅ Execution completed"]);
    } catch (error) {
      setOutput(prev => [...prev, `❌ Error: ${error}`]);
    } finally {
      setIsRunning(false);
    }
  };

  const stopExecution = () => {
    setIsRunning(false);
    if (waitingForInput && inputResolverRef.current) {
      inputResolverRef.current("");
      setWaitingForInput(false);
      inputResolverRef.current = null;
    }
    setOutput(prev => [...prev, "⏹️ Execution stopped"]);
  };

  const clearOutput = () => {
    setOutput([]);
  };

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={onBack}
          className="btn-secondary flex items-center gap-2"
        >
          <ArrowLeft size={16} />
          Back to Code
        </button>
        <div className="flex gap-2">
          <button
            onClick={clearOutput}
            className="btn-secondary flex items-center gap-2"
            disabled={isRunning}
          >
            <Trash2 size={16} />
            Clear
          </button>
          {isRunning ? (
            <button
              onClick={stopExecution}
              className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors flex items-center gap-2"
            >
              <Square size={16} />
              Stop
            </button>
          ) : (
            <button
              onClick={runCode}
              className="btn-primary flex items-center gap-2"
              disabled={!pyodideReady}
            >
              <Play size={16} />
              {pyodideReady ? "Run" : "Loading..."}
            </button>
          )}
        </div>
      </div>

      {/* Output Terminal */}
      <div className="flex-1 bg-code-bg rounded-lg p-4 text-green-400 font-mono text-sm overflow-hidden flex flex-col">
        <div
          ref={outputRef}
          className="flex-1 overflow-y-auto whitespace-pre-wrap mb-4"
        >
          {output.length === 0 ? (
            <div className="text-slate-400">Click "Run" to execute the Python code...</div>
          ) : (
            output.map((line, index) => (
              <div key={index} className="mb-1">
                {line}
              </div>
            ))
          )}
        </div>

        {/* Input Field */}
        {waitingForInput && (
          <div className="flex items-center gap-2 border-t border-slate-600 pt-2">
            <span className="text-yellow-400">Input:</span>
            <input
              type="text"
              value={currentInput}
              onChange={(e) => setCurrentInput(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === "Enter") {
                  handleInputSubmit();
                }
              }}
              className="flex-1 bg-transparent border border-slate-600 rounded px-2 py-1 text-white focus:outline-none focus:border-green-400"
              placeholder="Enter your input and press Enter..."
              autoFocus
            />
            <button
              onClick={handleInputSubmit}
              className="bg-green-600 text-white px-3 py-1 rounded text-xs hover:bg-green-700 transition-colors"
            >
              Send
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
