import streamlit as st
import random
import streamlit.components.v1 as components

# ==================================================
# Page config
# ==================================================
st.set_page_config(
    page_title="IsiZulu-Wordle",
    layout="centered"
)

# ==================================================
# Sidebar
# ==================================================
with st.sidebar:
    st.markdown("### 👥 Umlobi wohlelo")
    st.info(
        "**Lolu hlelo lusungulwe ngu:**\n\n"
        "🎓 **Mthuli Buthelezi**\n\n"
        "🎓 **Ubuchwepheshe boLuntu**\n\n"
        "**ubuchwephesheboluntu@gmail.com**"
    )

# ==================================================
# IsiZulu words
# ==================================================
WORDS = [
    "pheka","wothi","khuma","thela","thula","thena","phuma","thuma","phuza","khula",
    "xubha","phula","lokhu","zonke","ntula","bhema","chela","vutha","butha","qhuba",
    "khiza","shona","vunwa","khuza","isimo","umusa","yipha","yidla","nweba","bheka",
    "bhula","iqhwa","umoya","ubuso","elama","centa","bukwa","bopha","ilifu","elula",
    "ubaba","umama","usisi","klama","xosha","ulimi","isisu","inunu","ilisu","senga",
    "indlu","gwaza","nxese","bhaka","igazi","uzalo","isono","esula","yimba","nyela",
    "izulu","zalwa","hlela","shela","usebe","phuka","inoni","izolo","sonta","amasu",
    "amafu","itshe","ipapa","igula","iliso","ihaba","ikati","ukusa","umufi","ukona",
    "yenda","bhala","ibala","futha","funda","hlola","donsa","shuba","lotha","iholo",
    "isilo","ixoxo","hhema","ubisi","solwa","icici","yizwa","sitha","felwa","zwela",
    "cwila","ndiza","iqoqo","isiko","usiko"
]
WORDS = [w for w in WORDS if len(w) == 5]

target_word = random.choice(WORDS)

# ==================================================
# Title
# ==================================================
st.markdown("<h1 style='text-align:center;'>IsiZulu-Wordle</h1>", unsafe_allow_html=True)
st.markdown(
    "<p style='text-align:center;'>Faka izinhlamvu zamagama ezinhlanu. Cindezela u-<b>ENTER</b> ukuqinisekisa umugqa.</p>",
    unsafe_allow_html=True
)

# ==================================================
# Wordle Grid (FULLY CLIENT-SIDE LOGIC)
# ==================================================
html = f"""
<style>
body {{
    background-color: #121213;
}}
.grid {{
    display: grid;
    grid-template-rows: repeat(6, 1fr);
    gap: 12px;
    justify-content: center;
    margin-top: 20px;
}}
.row {{
    display: grid;
    grid-template-columns: repeat(5, 64px);
    gap: 12px;
}}
.cell {{
    width: 64px;
    height: 64px;
    text-align: center;
    font-size: 34px;
    font-weight: bold;
    text-transform: uppercase;
    background-color: #121213;
    color: white;
    border: 2px solid #3a3a3c;
    border-radius: 6px;
}}
.cell:focus {{
    outline: none;
    border-color: #565758;
}}
.correct {{ background-color: #538d4e; border-color: #538d4e; }}
.present {{ background-color: #b59f3b; border-color: #b59f3b; }}
.absent {{ background-color: #3a3a3c; border-color: #3a3a3c; }}
</style>

<script>
const target = "{target_word}";
let currentRow = 0;

function handleInput(e, r, c) {{
    const cell = e.target;
    cell.value = cell.value.slice(-1);

    if (cell.value && c < 4) {{
        document.getElementById(`cell-${r}-${c+1}`).focus();
    }}
}}

function handleKey(e, r, c) {{
    if (e.key === "Enter" && c === 4) {{
        submitRow(r);
    }}
}}

function submitRow(r) {{
    let guess = "";
    let cells = [];

    for (let c = 0; c < 5; c++) {{
        const cell = document.getElementById(`cell-${r}-${c}`);
        if (!cell.value) return;
        guess += cell.value.toLowerCase();
        cells.push(cell);
    }}

    let used = {{}};
    for (let ch of target) {{
        used[ch] = (used[ch] || 0) + 1;
    }}

    for (let i = 0; i < 5; i++) {{
        if (guess[i] === target[i]) {{
            cells[i].classList.add("correct");
            used[guess[i]]--;
        }}
    }}

    for (let i = 0; i < 5; i++) {{
        if (!cells[i].classList.contains("correct")) {{
            if (used[guess[i]] > 0) {{
                cells[i].classList.add("present");
                used[guess[i]]--;
            }} else {{
                cells[i].classList.add("absent");
            }}
        }}
    }}

    currentRow++;
    if (currentRow < 6) {{
        document.getElementById(`cell-${currentRow}-0`).focus();
    }}
}}

</script>

<div class="grid">
"""

for r in range(6):
    html += "<div class='row'>"
    for c in range(5):
        html += f"""
        <input id="cell-{r}-{c}"
               class="cell"
               maxlength="1"
               oninput="handleInput(event,{r},{c})"
               onkeydown="handleKey(event,{r},{c})">
        """
    html += "</div>"
html += "</div>"

components.html(html, height=520)

# ==================================================
# Footer
# ==================================================
st.markdown("---")
st.markdown(
    """
    <div style='text-align:center; color:#666;'>
        <p><strong>🔬 Uhlelo LwesiZulu Lokudlala kanye Nokufunda Ngokubumba Amagama Olimi LwesiZulu</strong></p>
        <p><em>· Uhlelo Lwesizindalwazi Lokucwaninga kanye Nokufunda Ulimi LwesiZulu</em></p>
    </div>
    """,
    unsafe_allow_html=True
)
