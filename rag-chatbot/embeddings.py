from qdrant_client import QdrantClient

# Connect to Qdrant Cloud
client = QdrantClient(url="https://YOUR-QDRANT-INSTANCE")

def query_book(question):
    # Example: semantic search
    results = client.search(
        collection_name="textbook-chapters",
        query_text=question,
        top=3
    )
    # Top results ka text combine karo
    answer = " ".join([r.payload['text'] for r in results])
    return answer
