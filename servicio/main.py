from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
from logica import procesar_consulta, indexar_corpus, ver_database, agregar_documentos,borrar_documentos

app = FastAPI(title="Proyecto Calclin", version="0.0.1")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

class Consulta(BaseModel):
    pregunta: str

class Respuesta(BaseModel):
    respuesta: str

class Base(BaseModel):
    registros: list[dict]

class Documentos(BaseModel):
    documentos: list[str]
    metadatos: list[dict]

@app.get("/salud")
def salud():
    return {"estado": "ok"}

@app.get("/indexar_corpus")
def indexar_corpus():
    indexar_corpus()
    return {"estado": "corpus inicial indexado"}

@app.get("/listar", response_model=Base)
def listar():
    datos = ver_database()
    registros =[{"ids": datos["ids"][i], "documento": datos["documents"][i], "fuentes": datos["metadatas"][i]} for i in range(len(datos["ids"]))]
    return Base(registros=registros)

@app.post("/indexar_documentos")
def indexar_documentos(registros: Documentos):
    agregar_documentos(texto= registros.documentos, metadatos=registros.metadatos)
    return {"estado": "documentos indexados"}

@app.get("/borrar_documento/{ids}")
def borrar_documento(ids: str):
    borrar_documentos(ids)
    return {"estado": "documento borrado"}

@app.post("/consultar", response_model=Respuesta)
def consultar(consulta: Consulta):
    texto = procesar_consulta(consulta.pregunta)
    return Respuesta(respuesta=texto)

