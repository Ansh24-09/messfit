from fastapi import FastAPI

app = FastAPI(title="MessFit API")


@app.get("/health")
def health():
    return {"status": "ok"}
