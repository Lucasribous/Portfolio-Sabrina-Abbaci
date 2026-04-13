@echo off
:: Se place assurement dans le dossier du script
cd /d "%~dp0"

:: Exécute l'arbre et l'envoie directement dans le presse-papier
(
    echo DOSSIER : %cd%
    echo.
    tree /f /a
) | clip

:: Le script s'arrête ici et la fenêtre se ferme