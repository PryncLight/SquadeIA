# Sécurité
- Le dépôt est public : aucun mot de passe, clé service_role, donnée de membre ni document interne.
- La clé « anon » de Supabase dans le code est prévue pour être publique ; la protection vient des règles RLS de squad-setup.sql.
- Toute règle de droit se vérifie côté base, pas seulement dans l'application.
- Toute nouvelle table active RLS.
- Tester chaque règle avec un compte membre ET un compte coordinateur.
- Le coordinateur ne lit pas les messages privés.
