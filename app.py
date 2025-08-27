from flask import Flask, request, jsonify
from flask_cors import CORS
import firebase_admin
from firebase_admin import credentials, firestore
import os

app = Flask(__name__)
CORS(app)  # Enable Cross-Origin requests

# Initialize Firebase Admin SDK with service account
SERVICE_ACCOUNT_PATH = os.getenv('GOOGLE_APPLICATION_CREDENTIALS', 'serviceAccountKey.json')

try:
    cred = credentials.Certificate(SERVICE_ACCOUNT_PATH)
    firebase_admin.initialize_app(cred)
except Exception as e:
    print(f"Failed to initialize Firebase Admin SDK: {e}")
    exit(1)

db = firestore.client()

@app.route('/expenses', methods=['POST'])
def add_expense():
    try:
        data = request.get_json()
        required_fields = ['user_id', 'amount', 'category', 'description']
        if not data or any(field not in data for field in required_fields):
            return jsonify({'error': 'Missing required fields: user_id, amount, category, description'}), 400

        expense_data = {
            'user_id': data['user_id'],
            'amount': float(data['amount']),
            'category': data['category'],
            'description': data['description'],
            'timestamp': firestore.SERVER_TIMESTAMP
        }
        db.collection('expenses').add(expense_data)
        return jsonify({'message': 'Expense added successfully'}), 201

    except Exception as e:
        return jsonify({'error': f"Failed to add expense: {str(e)}"}), 500

@app.route('/expenses/<string:user_id>', methods=['GET'])
def get_expenses(user_id):
    try:
        expenses_ref = (
            db.collection('expenses')
            .where('user_id', '==', user_id)
            .order_by('timestamp', direction=firestore.Query.DESCENDING)
        )
        docs = expenses_ref.stream()
        expenses = []
        for doc in docs:
            exp = doc.to_dict()
            exp['id'] = doc.id
            if exp.get('timestamp'):
                exp['timestamp'] = exp['timestamp'].isoformat()
            else:
                exp['timestamp'] = None
            expenses.append(exp)
        return jsonify({'expenses': expenses}), 200
    except Exception as e:
        return jsonify({'error': f"Failed to get expenses: {str(e)}"}), 500

@app.route('/')
def index():
    return jsonify({'message': 'Cloud Expense Tracker API is running.'})

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)
