let items = [
    "Milk", "Eggs", "Bread", "Apples", "Coffee", 
    "Chicken", "Rice", "Spinach", "Butter", "Bananas",
    "Garlic", "Onions", "Pasta", "Tomatoes", "Olive Oil",
    "Greek Yogurt", "Almonds", "Cheddar Cheese", "Honey", "Avocado"
];

function renderList() {
    const listEl = document.getElementById('groceryList');
    listEl.innerHTML = items.map(item => `<li>${item}</li>`).join('');
}

function addItem() {
    const input = document.getElementById('itemInput');
    if (input.value.trim()) {
        items.push(input.value.trim());
        input.value = '';
        renderList();
    }
}

// --- SORTING ALGORITHM ---

function mySort(arr) {
    const list = [...arr]; 
    let attempts = 0;
    const maxAttempts = 1000000; 

    const isSorted = (array) => {
        for (let i = 1; i < array.length; i++) {
            if (array[i - 1].toLowerCase() > array[i].toLowerCase()) return false;
        }
        return true;
    };

    const shuffle = (array) => {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
    };

    while (!isSorted(list) && attempts < maxAttempts) {
        shuffle(list);
        attempts++;
    }

    return list;
}

// --- WRAPPERS ---
function runSort() {
    const start = performance.now();
    items = mySort(items);
    const end = performance.now();
    
    const duration = end - start;
    renderList();
    
    document.getElementById('stats').innerText = `Sort took ${duration.toFixed(4)}ms`;
    testSolution("mySort", duration, items);
}

async function testSolution(algoName, timeTaken, sortedList) {
    try {
        const response = await fetch('http://127.0.0.1:54321/test-solution', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                algorithm: algoName,
                time: timeTaken,
                items: sortedList
            })
        });
        const result = await response.json();
        console.log("Flask received the list:", result.message);
    } catch (error) {
        console.error("Communication error:", error);
    }
}

// Initial Render
renderList();