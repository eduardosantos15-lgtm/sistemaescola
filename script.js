// Importa as funções do Firebase usando links diretos (CDN)
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.0.0/firebase-app.js";
import { getFirestore, collection, addDoc, getDocs, query, where } from "https://www.gstatic.com/firebasejs/10.0.0/firebase-firestore.js";

// Suas credenciais oficiais do AlbericoAvaliacoes
const firebaseConfig = {
  apiKey: "AIzaSyCXGRI7bpZkTmsFe92K-uXrS4ymIYKao3Y",
  authDomain: "albericoavaliacoes.firebaseapp.com",
  projectId: "albericoavaliacoes",
  storageBucket: "albericoavaliacoes.firebasestorage.app",
  messagingSenderId: "573646776271",
  appId: "1:573646776271:web:a7b598683b466c7f5494b"
};

// Inicializa o Firebase e o Banco de Dados (Firestore)
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Captura o formulário
const formulario = document.getElementById("formulario");

// SÓ EXECUTA SE ESTIVER NA PÁGINA DO FORMULÁRIO (INDEX)
if (formulario) {
    formulario.addEventListener("submit", async function(e) {
        e.preventDefault();

        const professor = document.getElementById("professor").value;
        const componente = document.getElementById("componente").value;
        const turma = document.getElementById("turma").value;
        const data = document.getElementById("data").value;
        const tipo = document.getElementById("tipo").value;
        const observacao = document.getElementById("observacao").value;

        // Cria o objeto
        const avaliacao = {
            professor,
            componente,
            turma,
            data,
            tipo,
            observacao
        };

        try {
            // Verifica na nuvem (Firebase) se já existe avaliação para a mesma turma na mesma data
            const q = query(collection(db, "avaliacoes"), where("turma", "==", turma), where("data", "==", data));
            const querySnapshot = await getDocs(q);

            if (!querySnapshot.empty) {
                const continuar = confirm(
                    "⚠️ Atenção!\n\nJá existe uma avaliação cadastrada para esta turma nesta data.\n\nDeseja salvar mesmo assim?"
                );
                if (!continuar) {
                    return;
                }
            }

            // Salva na Nuvem (Firebase)
            await addDoc(collection(db, "avaliacoes"), avaliacao);

            alert("✅ Avaliação cadastrada com sucesso na Nuvem!");
            formulario.reset();

        } catch (erro) {
            console.error("Erro ao salvar no Firebase: ", erro);
            alert("❌ Erro ao salvar na nuvem. Verifique a conexão.");
        }
    });
}