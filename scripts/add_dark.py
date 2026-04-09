with open("src/app/globals.css", "r") as f:
    css = f.read()

dark_vars = """
[data-theme='dark'] {
  --bg-color: #0f172a;
  --text-main: #f8fafc;
  --text-muted: #94a3b8;
  --card-bg: #1e293b;
  --control-bg: #334155;
  --border-color: #334155;
  --grid-color: rgba(255,255,255,0.05);
  --header-bg: rgba(15, 23, 42, 0.85);
  --primary-color: #7b6dff;
  --primary-hover: #9184ff;
}

"""

if "[data-theme='dark']" not in css:
    css = dark_vars + css

with open("src/app/globals.css", "w") as f:
    f.write(css)
