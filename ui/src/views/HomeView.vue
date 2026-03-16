<template>
  <main class="home">
    <section class="hero">
      <div class="overlay"></div>

      <div class="hero-content">
        <p class="tag">Baby-Foot Tournament App</p>
        <h1>Mais qui est le roi du bar ?</h1>
        <p class="subtitle">
          Retrouve les tournois en cours, découvre les prochaines compétitions
          et accède rapidement aux informations importantes.
        </p>

        <div class="actions">
          <button class="primary-btn" @click="goToTournament">
            Voir les tournois
          </button>
        </div>
      </div>
    </section>

    <section class="features">
      <div class="section-header">
        <h2>TODO :Presenter fonctionnalité ...</h2>
        <p>TODO :Phrase d'accroche</p>
      </div>

      <div class="cards">
        <article class="card">
          <div class="icon">🗓️</div>
          <h3>Tournois</h3>
          <p>TODO :Consulter timeline tournoi etc ...</p>
        </article>

        <article class="card">
          <div class="icon">🏃</div>
          <h3>Players</h3>
          <p>TODO :Consulter joueurs et équipes</p>
        </article>

        <article class="card">
          <div class="icon">🏆</div>
          <h3>Classement</h3>
          <p>TODO :Consulter classement scoring etc ...</p>
        </article>
      </div>
    </section>
  </main>
</template>

<script setup>
import { useRouter } from 'vue-router';

const router = useRouter();

const goToTournament = () => {
  router.push('/tournament');
};
</script>

<style scoped>
.home {
  min-height: 100vh;
  background:
    radial-gradient(
      circle at top left,
      rgba(255, 255, 255, 0.08),
      transparent 30%
    ),
    linear-gradient(135deg, #0f172a, #1e293b, #334155);
  color: #ffffff;
}

/* HERO */
.hero {
  position: relative;
  min-height: 70vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 4rem 1.5rem;
  text-align: center;
  overflow: hidden;
}

.overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to bottom right,
    rgba(59, 130, 246, 0.15),
    rgba(16, 185, 129, 0.08)
  );
  pointer-events: none;
}

.hero-content {
  position: relative;
  max-width: 850px;
  z-index: 1;
}

.tag {
  display: inline-block;
  margin-bottom: 1rem;
  padding: 0.45rem 0.9rem;
  border: 1px solid rgba(255, 255, 255, 0.18);
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.08);
  font-size: 0.9rem;
  font-weight: 600;
  letter-spacing: 0.4px;
  backdrop-filter: blur(6px);
}

.hero h1 {
  margin: 0;
  font-size: clamp(2.2rem, 5vw, 4.5rem);
  line-height: 1.1;
  font-weight: 800;
}

.subtitle {
  max-width: 700px;
  margin: 1.5rem auto 0;
  font-size: 1.1rem;
  line-height: 1.7;
  color: #cbd5e1;
}

.actions {
  margin-top: 2rem;
}

.primary-btn {
  border: none;
  border-radius: 14px;
  padding: 1rem 1.6rem;
  font-size: 1rem;
  font-weight: 700;
  cursor: pointer;
  color: #0f172a;
  background: linear-gradient(135deg, #f8fafc, #cbd5e1);
  box-shadow: 0 10px 30px rgba(15, 23, 42, 0.3);
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease,
    opacity 0.2s ease;
}

.primary-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 14px 35px rgba(15, 23, 42, 0.4);
  opacity: 0.95;
}

/* FEATURES */
.features {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem 1.5rem 5rem;
}

.section-header {
  text-align: center;
  margin-bottom: 2.5rem;
}

.section-header h2 {
  margin-bottom: 0.75rem;
  font-size: 2rem;
}

.section-header p {
  margin: 0;
  color: #cbd5e1;
  font-size: 1rem;
}

.cards {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
}

.card {
  padding: 1.8rem;
  border-radius: 22px;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.12);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.18);
  backdrop-filter: blur(8px);
  transition:
    transform 0.2s ease,
    border-color 0.2s ease;
}

.card:hover {
  transform: translateY(-4px);
  border-color: rgba(255, 255, 255, 0.22);
}

.icon {
  font-size: 2rem;
  margin-bottom: 1rem;
}

.card h3 {
  margin: 0 0 0.75rem;
  font-size: 1.2rem;
}

.card p {
  margin: 0;
  color: #cbd5e1;
  line-height: 1.6;
}

/* RESPONSIVE */
@media (max-width: 900px) {
  .cards {
    grid-template-columns: 1fr;
  }

  .hero {
    min-height: 60vh;
  }

  .subtitle {
    font-size: 1rem;
  }
}
</style>
