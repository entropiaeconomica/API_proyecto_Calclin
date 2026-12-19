### PRESENTACIÓN

**Esta  aplicación realiza las principales tareas de un servicio  RAG. Como primera tarea puede indexar un corpus inicial, almacenando sus documentos en una base local. A partir de esta base de conocimiento inicial otras tareas que se pueden realizar son: Agregar nuevos documentos a la base, Borrar un documento de la base, Listar los documentos en la base, Evaluar la precisión y exhaustividad en la recuperación de documentos indexados y Procesar una consulta del usuario para ser respondida por el modelo de IA generativo usando la  base de conocimiento indexada.**

### LISTA DE TAREAS
1. Indexar Corpus inicial
    * indexar_corpus()
2. Listar documentos en la base
    * ver_database()
3. Agregar documentos a la base
    * texto = input("Ingresa el documento a agregar como str ")
    * metadatos = input("Ingresa los metadatos como dict {'fuente': 'nombre fuente'} ")
    * agregar_documentos(texto, metadatos)
4. Borrar documento de la base
    * ids = input("Ingresa ids de documento a borrar como str ")
    * borrar_documentos(ids)
5. Evaluar exhaustividad en la recuperación
    * evaluar_recuperacion()
6. Procesar una consulta
    * pregunta = input ("Ingresa pregunta a la IA como str ")
    * respuesta = procesar_consulta(pregunta)

