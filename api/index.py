from backend.server import app

# Vercel requires the variable to be named 'app'
# This maps the FastAPI app to the Vercel handler
app = app
