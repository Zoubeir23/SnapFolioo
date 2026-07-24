-- ============================================
-- Script de Vérification des Migrations
-- SnapFolio - Vérification de la base de données
-- ============================================

-- 1. Vérifier si la table 'resumes' existe
SELECT 
    CASE 
        WHEN EXISTS (
            SELECT FROM information_schema.tables 
            WHERE table_schema = 'public' 
            AND table_name = 'resumes'
        ) 
        THEN '✅ Table resumes existe'
        ELSE '❌ Table resumes N''EXISTE PAS'
    END AS status_resumes_table;

-- 2. Vérifier la structure de la table 'resumes' si elle existe
SELECT 
    column_name,
    data_type,
    is_nullable,
    column_default
FROM information_schema.columns
WHERE table_schema = 'public' 
AND table_name = 'resumes'
ORDER BY ordinal_position;

-- 3. Vérifier les contraintes et index de la table 'resumes'
SELECT 
    conname AS constraint_name,
    contype AS constraint_type,
    pg_get_constraintdef(oid) AS definition
FROM pg_constraint
WHERE conrelid = 'public.resumes'::regclass;

-- 4. Vérifier si Row Level Security (RLS) est activé sur 'resumes'
SELECT 
    tablename,
    rowsecurity AS rls_enabled,
    CASE 
        WHEN rowsecurity THEN '✅ RLS activé'
        ELSE '❌ RLS désactivé'
    END AS rls_status
FROM pg_tables
WHERE schemaname = 'public' 
AND tablename = 'resumes';

-- 5. Vérifier les politiques RLS sur 'resumes'
SELECT 
    policyname,
    cmd AS command,
    qual AS using_expression,
    with_check AS with_check_expression
FROM pg_policies
WHERE schemaname = 'public' 
AND tablename = 'resumes'
ORDER BY policyname;

-- 6. Vérifier les triggers sur 'resumes'
SELECT 
    trigger_name,
    event_manipulation,
    event_object_table,
    action_statement
FROM information_schema.triggers
WHERE event_object_schema = 'public'
AND event_object_table = 'resumes'
ORDER BY trigger_name;

-- 7. Vérifier les index sur 'resumes'
SELECT 
    indexname,
    indexdef
FROM pg_indexes
WHERE schemaname = 'public' 
AND tablename = 'resumes'
ORDER BY indexname;

-- 8. Compter le nombre de CVs (si la table existe)
SELECT 
    COUNT(*) AS total_resumes,
    COUNT(DISTINCT user_id) AS unique_users
FROM public.resumes;

-- 9. Vérifier aussi la table 'portfolios' (pour comparaison)
SELECT 
    CASE 
        WHEN EXISTS (
            SELECT FROM information_schema.tables 
            WHERE table_schema = 'public' 
            AND table_name = 'portfolios'
        ) 
        THEN '✅ Table portfolios existe'
        ELSE '❌ Table portfolios N''EXISTE PAS'
    END AS status_portfolios_table;

-- 10. Résumé des tables principales
SELECT 
    table_name,
    CASE 
        WHEN table_name IN ('portfolios', 'resumes', 'portfolio_versions', 'portfolio_collaborators', 'analytics_views')
        THEN '✅'
        ELSE 'ℹ️'
    END AS status
FROM information_schema.tables
WHERE table_schema = 'public'
AND table_type = 'BASE TABLE'
ORDER BY table_name;

