from django.shortcuts import render
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
import json, logging, os
from pymongo import MongoClient

mongo_uri = 'mongodb://' + os.environ["MONGO_HOST"] + ':' + os.environ["MONGO_PORT"]
db = MongoClient(mongo_uri)['test_db']

class TodoListView(APIView):

    def get(self, request):
        # Implement this method - return all todo items from db instance above.
        try:
            todos_collection = db['todos']
            todos = []
            
            for doc in todos_collection.find():
                doc['_id'] = str(doc['_id'])
                todos.append(doc)
            
            return Response(todos, status=status.HTTP_200_OK)
        except Exception as e:
            return Response({"error": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
        
    def post(self, request):
        # Implement this method - accept a todo item in a mongo collection, persist it using db instance above.
        
        try:
            print(f"Received: {request.data}", flush=True)
            data = request.data
            if hasattr(data, 'copy'):
                data = data.copy()
            else:
                data = dict(data)

            if not data:
                return Response({"error": "No data provided"}, status=status.HTTP_400_BAD_REQUEST)
            
            todos_collection = db['todos']
            
            # insert the new todo item
            result = todos_collection.insert_one(data)
            
            # send back the created item with its new ID
            data['_id'] = str(result.inserted_id)
            
            return Response(data, status=status.HTTP_201_CREATED)
        except Exception as e:
            print(f"Server Error: {str(e)}", flush=True)
            return Response({"error": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
        

