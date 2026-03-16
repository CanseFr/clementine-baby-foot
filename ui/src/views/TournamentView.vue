<template>
  <main class="tournament-page">
    <section class="hero">
      <div>
        <p class="eyebrow">Tournois</p>
        <h1>Liste des tournois programmés</h1>
        <p class="subtitle">
          Consulte les rencontres à venir, les matchs terminés et les événements
          annulés.
        </p>
      </div>
    </section>

    <section class="table-section">
      <div class="table-card">
        <div class="table-header">
          <div>
            <h2>Planning des matchs</h2>
            <p>{{ sortedTournaments.length }} match(s) trouvé(s)</p>
          </div>

          <button class="back-btn" @click="goHome">Retour à l'accueil</button>
        </div>

        <div v-if="loading" class="state-box">Chargement des tournois...</div>

        <div v-else-if="error" class="state-box error">
          {{ error }}
        </div>

        <div v-else-if="sortedTournaments.length === 0" class="state-box">
          Aucun tournoi programmé pour le moment.
        </div>

        <div v-else class="table-wrapper">
          <table class="tournament-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Heure</th>
                <th>Tournoi</th>
                <th>Équipe A</th>
                <th>Score</th>
                <th>Équipe B</th>
                <th>Statut</th>
              </tr>
            </thead>

            <tbody>
              <tr v-for="match in sortedTournaments" :key="match.id">
                <td>{{ formatDate(match.date) }}</td>
                <td>{{ formatTime(match.date) }}</td>
                <td>
                  <span class="tournament-id">
                    {{ shortId(match.tournamentId) }}
                  </span>
                </td>
                <td>{{ formatTeam(match.teamAId) }}</td>
                <td>
                  <span
                    v-if="match.status === 'COMPLETED'"
                    class="score completed-score"
                  >
                    {{ match.scoreTeamA }} - {{ match.scoreTeamB }}
                  </span>
                  <span v-else class="score pending-score"> — </span>
                </td>
                <td>{{ formatTeam(match.teamBId) }}</td>
                <td>
                  <span class="status-badge" :class="statusClass(match.status)">
                    {{ formatStatus(match.status) }}
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  </main>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();

const tournaments = ref([]);
const loading = ref(false);
const error = ref('');

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

const goHome = () => {
  router.push('/');
};

const fetchTournaments = async () => {
  loading.value = true;
  error.value = '';

  try {
    const response = await fetch(`${API_URL}/match`);

    if (!response.ok) {
      throw new Error('Impossible de récupérer les tournois.');
    }

    const data = await response.json();
    tournaments.value = data;
  } catch (err) {
    error.value = err.message || 'Une erreur est survenue.';
  } finally {
    loading.value = false;
  }
};

onMounted(() => {
  fetchTournaments();
});

const sortedTournaments = computed(() => {
  return [...tournaments.value].sort((a, b) => {
    return new Date(a.date) - new Date(b.date);
  });
});

const formatDate = (date) => {
  return new Date(date).toLocaleDateString('fr-FR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });
};

const formatTime = (date) => {
  return new Date(date).toLocaleTimeString('fr-FR', {
    hour: '2-digit',
    minute: '2-digit',
  });
};

const formatStatus = (status) => {
  const labels = {
    UPCOMING: 'À venir',
    COMPLETED: 'Terminé',
    CANCELLED: 'Annulé',
  };

  return labels[status] || status;
};

const statusClass = (status) => {
  const classes = {
    UPCOMING: 'upcoming',
    COMPLETED: 'completed',
    CANCELLED: 'cancelled',
  };

  return classes[status] || '';
};

const shortId = (id) => {
  return id?.slice(0, 8) || 'N/A';
};

const formatTeam = (teamId) => {
  if (!teamId) return 'Équipe inconnue';
  return `Équipe ${teamId.slice(0, 6)}`;
};
</script>

<style scoped>
.tournament-page {
  min-height: 100vh;
  background:
    radial-gradient(
      circle at top left,
      rgba(59, 130, 246, 0.08),
      transparent 25%
    ),
    linear-gradient(180deg, #f8fafc 0%, #e2e8f0 100%);
  color: #0f172a;
  padding: 2rem;
}

.hero {
  max-width: 1200px;
  margin: 0 auto 2rem;
  padding: 2rem 0 1rem;
}

.eyebrow {
  margin: 0 0 0.5rem;
  color: #2563eb;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  font-size: 0.85rem;
}

.hero h1 {
  margin: 0;
  font-size: clamp(2rem, 4vw, 3rem);
  line-height: 1.1;
}

.subtitle {
  margin-top: 1rem;
  max-width: 700px;
  color: #475569;
  font-size: 1.05rem;
  line-height: 1.6;
}

.table-section {
  max-width: 1200px;
  margin: 0 auto;
}

.table-card {
  background: rgba(255, 255, 255, 0.85);
  border: 1px solid rgba(148, 163, 184, 0.2);
  border-radius: 24px;
  box-shadow: 0 20px 50px rgba(15, 23, 42, 0.08);
  backdrop-filter: blur(10px);
  overflow: hidden;
}

.table-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  padding: 1.5rem 1.5rem 1rem;
  border-bottom: 1px solid #e2e8f0;
}

.table-header h2 {
  margin: 0;
  font-size: 1.4rem;
}

.table-header p {
  margin: 0.35rem 0 0;
  color: #64748b;
}

.back-btn {
  border: none;
  border-radius: 12px;
  background: #0f172a;
  color: white;
  padding: 0.85rem 1.1rem;
  font-weight: 600;
  cursor: pointer;
  transition:
    transform 0.2s ease,
    opacity 0.2s ease;
}

.back-btn:hover {
  transform: translateY(-1px);
  opacity: 0.95;
}

.table-wrapper {
  width: 100%;
  overflow-x: auto;
}

.tournament-table {
  width: 100%;
  border-collapse: collapse;
  min-width: 900px;
}

.tournament-table thead {
  background: #f8fafc;
}

.tournament-table th {
  text-align: left;
  padding: 1rem 1.5rem;
  font-size: 0.9rem;
  color: #334155;
  font-weight: 700;
  border-bottom: 1px solid #e2e8f0;
}

.tournament-table td {
  padding: 1rem 1.5rem;
  border-bottom: 1px solid #e2e8f0;
  color: #1e293b;
  vertical-align: middle;
}

.tournament-table tbody tr:hover {
  background: rgba(248, 250, 252, 0.9);
}

.tournament-id {
  display: inline-block;
  background: #e2e8f0;
  color: #334155;
  border-radius: 999px;
  padding: 0.35rem 0.7rem;
  font-size: 0.85rem;
  font-weight: 600;
}

.score {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 70px;
  padding: 0.4rem 0.75rem;
  border-radius: 999px;
  font-weight: 700;
}

.completed-score {
  background: #dbeafe;
  color: #1d4ed8;
}

.pending-score {
  background: #f1f5f9;
  color: #64748b;
}

.status-badge {
  display: inline-block;
  padding: 0.45rem 0.8rem;
  border-radius: 999px;
  font-size: 0.85rem;
  font-weight: 700;
}

.upcoming {
  background: #fef3c7;
  color: #b45309;
}

.completed {
  background: #dcfce7;
  color: #15803d;
}

.cancelled {
  background: #fee2e2;
  color: #b91c1c;
}

.state-box {
  padding: 2rem 1.5rem;
  color: #475569;
  font-weight: 500;
}

.state-box.error {
  color: #b91c1c;
}

@media (max-width: 768px) {
  .tournament-page {
    padding: 1rem;
  }

  .table-header {
    flex-direction: column;
    align-items: flex-start;
  }

  .back-btn {
    width: 100%;
  }
}
</style>
