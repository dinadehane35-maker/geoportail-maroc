# Géoportail Maroc - Application Web SIG

## 📋 Description du Projet

Application Web SIG statique développée avec **Leaflet** et **GeoServer** pour visualiser et analyser des données géographiques du Maroc.

## 🎯 Fonctionnalités Implémentées

### ✅ Carte de Base
- Carte interactive centrée sur le Maroc (Rabat)
- Intégration de 2 bases map :
  - OpenStreetMap (par défaut)
  - ESRI World Imagery

### ✅ Gestion des Couches
- **Couche WMS** depuis GeoServer (configurable)
- **Couche GeoJSON locale** avec les principales villes du Maroc :
  - Rabat (Capitale)
  - Casablanca (Ville économique)
  - Marrakech (Ville touristique)
  - Fès (Ville historique)
  - Tanger (Ville portuaire)
  - Agadir (Ville balnéaire)
- Activation/désactivation des couches via contrôles dans le panneau latéral

### ✅ Outils SIG
- **Mesure de distance** : calcul en kilomètres et mètres
- **Mesure de surface** : calcul en hectares et km²
- **Création d'objets géographiques** :
  - Points (POI) avec coordonnées
  - Lignes (polylignes) avec calcul de longueur
  - Polygones avec calcul de surface

### ✅ Interaction
- **Popups informatifs** pour chaque ville avec :
  - Nom de la ville
  - Type (capitale, ville économique, etc.)
  - Population
- **Styles personnalisés** pour les couches
- **Zoom automatique** sur les entités au clic

### ✅ Légende
- Légende cartographique claire et lisible
- Symboles pour zones d'intérêt, points importants et routes

### ✅ Export PDF
- Export de la carte en PDF incluant :
  - Carte complète
  - Titre du projet
  - Légende
  - Échelle
  - Date et heure

## 🛠️ Technologies Utilisées

- **HTML5** : Structure de la page
- **CSS3** : Stylisation et design responsive
- **JavaScript (ES6)** : Logique de l'application
- **Leaflet.js** : Bibliothèque de cartographie
- **Leaflet.draw** : Outils de dessin
- **Leaflet.measure** : Outils de mesure
- **jsPDF** : Génération de PDF
- **html2canvas** : Capture de la carte
- **Font Awesome** : Icônes

## 📁 Structure des Fichiers

```
geoportail-maroc/
│
├── index.html          # Page principale HTML
├── styles.css          # Feuille de style CSS
├── app.js              # Script JavaScript principal
└── README.md           # Ce fichier
```

## 🚀 Installation et Utilisation

### Prérequis
- Un navigateur web moderne (Chrome, Firefox, Edge, Safari)
- Un serveur web local (optionnel mais recommandé)

### Méthode 1 : Ouverture directe
1. Téléchargez tous les fichiers dans un même dossier
2. Double-cliquez sur `index.html`
3. L'application s'ouvre dans votre navigateur par défaut

### Méthode 2 : Serveur local (recommandé)

#### Avec Python :
```bash
# Python 3
python -m http.server 8000

# Puis ouvrez : http://localhost:8000
```

#### Avec Node.js (http-server) :
```bash
npm install -g http-server
http-server

# Puis ouvrez : http://localhost:8080
```

#### Avec VS Code :
- Installez l'extension "Live Server"
- Clic droit sur `index.html` → "Open with Live Server"

### Méthode 3 : GitHub Pages
1. Créez un repository GitHub
2. Uploadez tous les fichiers
3. Allez dans Settings → Pages
4. Sélectionnez la branche main
5. Votre site sera disponible à : `https://votre-username.github.io/nom-du-repo`

## ⚙️ Configuration GeoServer

Pour connecter votre propre serveur GeoServer :

1. Ouvrez le fichier `app.js`
2. Localisez la section "COUCHE WMS DEPUIS GEOSERVER"
3. Modifiez l'URL :

```javascript
const wmsLayer = L.tileLayer.wms('http://VOTRE-SERVEUR:8080/geoserver/wms', {
    layers: 'workspace:nom-de-votre-couche',
    format: 'image/png',
    transparent: true,
    attribution: 'GeoServer WMS'
});
```

## 📖 Guide d'Utilisation

### Gestion des Couches
- Utilisez les cases à cocher dans le panneau latéral pour activer/désactiver les couches
- Seule une couche de fond (OSM ou ESRI) peut être active à la fois

### Outils de Mesure
1. Cliquez sur "Mesurer Distance" ou "Mesurer Surface"
2. Cliquez sur la carte pour définir les points
3. Double-cliquez pour terminer la mesure
4. Les résultats s'affichent automatiquement

### Outils de Dessin
1. Cliquez sur l'outil désiré (Point, Ligne, Polygone)
2. Pour les points : cliquez directement sur la carte
3. Pour les lignes/polygones : 
   - Cliquez pour définir chaque point
   - Double-cliquez pour terminer
4. Les informations (longueur, surface) s'affichent automatiquement

### Export PDF
1. Cliquez sur "Exporter en PDF"
2. Patientez pendant la génération
3. Le PDF se télécharge automatiquement avec la date

### Informations en Temps Réel
- **Échelle** : Affichée en bas à gauche de la carte
- **Coordonnées** : Bougez la souris sur la carte pour voir les coordonnées

## 🎨 Personnalisation

### Modifier les Couleurs
Éditez le fichier `styles.css` :
```css
/* Couleur principale */
header {
    background: linear-gradient(135deg, #1e3c72 0%, #2a5298 100%);
}
```

### Ajouter des Villes
Éditez le fichier `app.js` dans la section `moroccanCities` :
```javascript
{
    "type": "Feature",
    "properties": {
        "name": "Nom de la ville",
        "population": "123456",
        "type": "Type de ville"
    },
    "geometry": {
        "type": "Point",
        "coordinates": [longitude, latitude]
    }
}
```

## 📊 Données Géographiques

### Villes Incluses
| Ville | Population | Coordonnées | Type |
|-------|-----------|-------------|------|
| Rabat | 577 827 | 33.9716°N, 6.8498°W | Capitale |
| Casablanca | 3 359 818 | 33.5731°N, 7.6114°W | Ville économique |
| Marrakech | 928 850 | 31.6295°N, 7.9811°W | Ville touristique |
| Fès | 1 112 072 | 34.0181°N, 4.9998°W | Ville historique |
| Tanger | 947 952 | 35.7595°N, 5.8084°W | Ville portuaire |
| Agadir | 421 844 | 30.4278°N, 9.5981°W | Ville balnéaire |

## 🔧 Dépannage

### La carte ne s'affiche pas
- Vérifiez votre connexion internet (les tuiles sont chargées en ligne)
- Ouvrez la console du navigateur (F12) pour voir les erreurs

### Le WMS GeoServer ne fonctionne pas
- Vérifiez que votre serveur GeoServer est démarré
- Vérifiez l'URL et le nom de la couche
- Assurez-vous que le CORS est configuré sur GeoServer

### L'export PDF ne fonctionne pas
- Certains bloqueurs de publicités peuvent bloquer html2canvas
- Essayez de désactiver temporairement les extensions du navigateur

## 📝 Notes Techniques

- **Application 100% statique** : Pas de backend requis
- **Fonctionne hors ligne** : Une fois les bibliothèques chargées
- **Responsive** : S'adapte aux tablettes et mobiles
- **Performance optimisée** : Chargement paresseux des couches

## 🎓 Contexte Pédagogique

Ce projet a été développé dans le cadre du module WebMapping pour :
- Mettre en pratique les concepts de développement web (HTML/CSS/JavaScript)
- Comprendre les SIG Web avec Leaflet
- Intégrer des données depuis GeoServer
- Créer une application cartographique interactive

## 📄 Licence

Projet pédagogique - Libre d'utilisation pour l'apprentissage

## 👨‍💻 Auteur

**Dina Dehane**

Développé pour le module WebMapping  
Enseignant : PR. TARIK CHAFIQ  
FACULTÉ DES SCIENCES BEN M'SIK  
Université Hassan II de Casablanca  

📅 Février 2026

## 📞 Support

Pour toute question ou problème :
- Ouvrez la console du navigateur (F12)
- Consultez les messages d'erreur
- Vérifiez que toutes les bibliothèques sont chargées

---

**Dernière mise à jour** : Février 2026
**Version** : 1.0
