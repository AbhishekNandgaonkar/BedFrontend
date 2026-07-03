const BASE_URL = 'https://bedbackend.onrender.com/api/bedmast'

async function handleResponse(res) {
const text = await res.text()
const data = text ? JSON.parse(text) : null

if (!res.ok) {
const message = data && data.error
? data.error
: `Request failed with status ${res.status}`
throw new Error(message)
}

return data
}

export async function fetchAllBeds() {
const res = await fetch(BASE_URL)
return handleResponse(res)
}

export async function fetchBed(recno) {
const res = await fetch(`${BASE_URL}/${recno}`)
return handleResponse(res)
}

export async function createBed(bed) {
const res = await fetch(BASE_URL, {
method: 'POST',
headers: { 'Content-Type': 'application/json' },
body: JSON.stringify(bed),
})
return handleResponse(res)
}

export async function updateBed(recno, bed) {
const res = await fetch(`${BASE_URL}/${recno}`, {
method: 'PUT',
headers: { 'Content-Type': 'application/json' },
body: JSON.stringify(bed),
})
return handleResponse(res)
}

export async function deleteBed(recno) {
const res = await fetch(`${BASE_URL}/${recno}`, {
method: 'DELETE',
})
return handleResponse(res)
}
