# Notifications admin PAVA Logement

## Alertes e-mail à chaque nouvelle demande propriétaire

L'API `/api/owner-leads` enregistre la demande, puis tente d'envoyer une notification à `sowbassirou532@gmail.com` via Resend. Une erreur e-mail ne bloque pas l'enregistrement du logement.

Configurer ces variables dans Vercel > Project > Settings > Environment Variables, puis redéployer :

- `RESEND_API_KEY` : clé API Resend (à créer dans le compte Resend).
- `RESEND_FROM_EMAIL` : adresse expéditrice validée par Resend, idéalement sur le domaine professionnel PAVA.
- `ADMIN_NOTIFICATION_EMAIL` : destinataire des alertes. Facultatif, par défaut `sowbassirou532@gmail.com`.
- `NEXT_PUBLIC_SITE_URL` : URL du site utilisée pour créer le lien vers l'admin. Facultatif, par défaut `https://pavalogementsn.com`.

Ne jamais mettre la clé API dans le code, GitHub, ni dans une variable préfixée par `NEXT_PUBLIC_`.

## Alertes dans le tableau de bord

Le badge « à valider » actualise le compteur toutes les 25 secondes. Quand une nouvelle demande arrive et que le tableau de bord est ouvert, il affiche une alerte. Le bouton « Activer les notifications navigateur » permet de demander l'autorisation du navigateur pour afficher une notification système.

Le compteur est disponible via `/api/admin/pending-count`.
