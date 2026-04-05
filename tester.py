import os
import requests
from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

@app.route('/test-solution', methods=['POST'])
def test_solution():
    data = request.json
    time_taken = data.get("time")
    sorted_items = data.get("items", [])
    
    print("-" * 30)
    print(f"Time:      {time_taken}ms")
    print(f"Item Count: {len(sorted_items)}")
    print(f"Sorted List: {', '.join(sorted_items[:5])}...")
    print("-" * 30)

    # test
    if time_taken < 5 and sorted_items == sorted(sorted_items):
        submit()

        return jsonify({
            "status": "success", 
            "message": f"Test Passed"
        }), 200
    

    return jsonify({
        "status": "success", 
        "message": f"Test Failed"
    }), 200



def submit():
    # Retrieve tokens from environment variables
    supabase_token = os.getenv("REALWORK_SUPABASE_ACCESS_TOKEN")
    post_id = os.getenv("REALWORK_POST_ID")

    if not supabase_token or not post_id:
        print("Warning: SUPABASE_ACCESS_TOKEN or POST_ID environment variable is missing.")
    else:
        # Send complete request to app
        url = "http://host.docker.internal:3000/api/completion"
        headers = {
            "Authorization": f"Bearer {supabase_token}",
            "Content-Type": "application/json"
        }
        payload = {
            "postId": post_id
        }

        try:
            # Make the POST request
            response = requests.post(url, headers=headers, json=payload, timeout=5)
            response.raise_for_status() # Raises an HTTPError for bad responses (4xx or 5xx)
            print(f"Successfully sent completion request. Status code: {response.status_code}")
        except requests.exceptions.RequestException as e:
            print(f"Failed to send completion request: {e}")
            return jsonify({
                "status": "success", 
                "message": f"Test Failed"
            }), 200

if __name__ == '__main__':
    app.run(port=54321, debug=True)