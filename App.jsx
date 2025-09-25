import React, { useState, useEffect } from 'react'
const filtered = notes.filter(n => (n.title + ' ' + n.body).toLowerCase().includes(query.toLowerCase()))


return (
<div className="app">
<header className="hero">
<h1>NebulaNotes</h1>
<p className="lead">Tiny notes, cosmic vibes — saves to your browser.</p>
</header>


<main className="container">
<form className="card composer" onSubmit={saveNote}>
<input placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} />
<textarea placeholder="Write your note..." value={body} onChange={e=>setBody(e.target.value)} />
<div className="composer-actions">
<button type="submit" className="btn">{editingId ? 'Update' : 'Save'}</button>
<button type="button" className="btn ghost" onClick={clearForm}>Clear</button>
</div>
</form>


<div className="search-row">
<input placeholder="Search notes..." value={query} onChange={e=>setQuery(e.target.value)} />
<div className="count">{filtered.length} note{filtered.length!==1?'s':''}</div>
</div>


<section className="grid">
{filtered.length === 0 && <div className="empty">No notes yet — write your first one.</div>}
{filtered.map(note => (
<article key={note.id} className="note" style={{ background: sampleColor(note.id) }}>
<div className="note-top">
<h3>{note.title || 'Untitled'}</h3>
<div className="meta">{note.updated || note.created}</div>
</div>
<p className="body">{note.body}</p>
<div className="note-actions">
<button onClick={() => editNote(note)} className="small">Edit</button>
<button onClick={() => deleteNote(note.id)} className="small">Delete</button>
</div>
</article>
))}
</section>
</main>


{toast && <div className="toast">{toast}</div>}


<footer className="foot">Made with ✨ — export by running <code>npm run build</code></footer>
</div>
)
}