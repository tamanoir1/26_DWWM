# EX-01 - Mes classifications

① dépendance fantôme.

② test qui n'assert rien, car il vérifie        seulement que ajouter est une fonction au lieu de regarder son effet sur le panier.

③ correcte, car elle compare à  un résultat chiffré calculé indépendamment de l'implémentation.

④ API inventée, car joinAll n'existe pas sur les    tableaux.

⑤ correctif faux, car les mois de Date vont de 0 à 11.

## Pourquoi ② est plus dangereux qu'un test     rouge

Un test qui n'assert rien est plus dangereux qu'un test rouge parce qu'il passe au vert et donne une fausse   confiance, alors qu'un test rouge se voit et force à agir.
