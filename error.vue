<template>
  <div class="error-page-wrapper">
    
    <HeaderSection />

    <div class="content-area">
      <div class="relative z-10 flex flex-col items-center text-center w-full max-w-3xl px-6">
        <h1 class="oups-text uppercase mb-4">OUPS !</h1>
        <h2 class="h3-text self-stretch mb-6">{{ errorContent.title }}</h2>
        <div class="body-medium flex flex-col gap-1 mb-10">
          <p>{{ errorContent.descLine1 }}</p>
          <p>{{ errorContent.descLine2 }}</p>
        </div>
        <button @click="handleError" class="cta-button">Retour à l'accueil</button>
      </div>
    </div>

    <FooterSection />

  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import HeaderSection from '~/components/sections/HeaderSection.vue'
import FooterSection from '~/components/sections/FooterSection.vue'

const props = defineProps({
  error: Object
})

const handleError = () => clearError({ redirect: '/' })

// LES 4 ERREURS DE TA MAQUETTE FIGMA
const errorContent = computed(() => {
  const code = props.error?.statusCode
  
  switch (code) {
    case 404:
      return { 
        title: "Cette page... n'existe pas !?", 
        descLine1: "Rien de grave, ça arrive.",
        descLine2: "On vous aide à retrouver votre chemin."
      }
    case 500:
      return { 
        title: "Notre serveur fait un petit caprice.", 
        descLine1: "On s'en occupe déjà.",
        descLine2: "Merci de votre patience, tout reviendra très vite."
      }
    case 502:
      return { 
        title: "La connexion met un peu plus de temps que prévu.", 
        descLine1: "Un simple rafraîchissement peut suffire.",
        descLine2: "Sinon, réessayez plus tard."
      }
    case 503:
      return { 
        title: "Le site prend une courte respiration.", 
        descLine1: "Maintenance ou affluence inattendue, cela ne dure jamais longtemps.",
        descLine2: "On revient dans un instant."
      }
    default:
      // Fallback au cas où une autre erreur (ex: 401, 403) se produit
      return { 
        title: "Une erreur inattendue est survenue.", 
        descLine1: "L'équipe technique a été prévenue.",
        descLine2: "Merci de votre compréhension."
      }
  }
})
</script>

<style scoped>
/* CONFIGURATION DE LA PAGE */
.error-page-wrapper {
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 1728px;
  margin: 0 auto;
  background-color: #F2FBFA;
}

/* LA ZONE CENTRALE PREND TOUTE LA HAUTEUR */
.content-area {
  position: relative;
  width: 100%;
  min-height: 100vh; /* Pousse le footer en bas */
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}

/* TYPOGRAPHIES FIGMA */
.oups-text {
  text-align: center;
  font-family: "Dunbar Text";
  font-size: 84px;
  font-weight: 750;
  line-height: 108px;
  text-transform: uppercase;
  background: url('/oups.png') lightgray 50% / cover no-repeat;
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.h3-text {
  color: #247D7B;
  text-align: center;
  font-family: "Dunbar Text";
  font-size: 28px;
  font-style: italic;
  font-weight: 700;
  line-height: 32px;
}

.body-medium {
  color: #247D7B;
  text-align: center;
  font-family: "Dunbar Text";
  font-size: 16px;
  font-style: italic;
  font-weight: 400;
  line-height: 21px;
}

.cta-button {
  padding: 12px 40px;
  border-radius: 8px;
  background: #309C97;
  color: white;
  font-size: 18px;
  font-weight: 700;
  font-style: italic;
  transition: all 0.3s ease;
}

.cta-button:hover {
  background: #178C85;
  transform: scale(1.05);
}

@media (max-width: 768px) {
  .oups-text { font-size: 44px; line-height: 52px; }
  .h3-text { font-size: 22px; }
  .content-area { min-height: 100svh; }
}
</style>