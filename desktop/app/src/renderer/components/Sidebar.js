export class Sidebar {

    render(){

        return `

<nav class="sidebar">

<h2>

ACKIOS

</h2>

<ul>

<li data-view="dashboard">
🏠 Dashboard
</li>

<li data-view="workspace">
📁 Workspace
</li>

<li data-view="brain">
🧠 Brain
</li>

<li data-view="knowledge">
📚 Knowledge
</li>

<li data-view="memory">
💾 Memory
</li>


<li data-view="universe">
🌌 Universe
</li>

<li data-view="settings">
⚙ Settings
</li>

</ul>

</nav>

`;

    }

}
