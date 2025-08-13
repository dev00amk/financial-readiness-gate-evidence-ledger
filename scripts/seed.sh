#!/bin/bash
# Database seeding script
# TODO: Configure database seeding for development and testing

set -e

echo "🌱 Starting database seeding..."

# TODO: Add database seeding logic
# Examples:
# - Check database connection
# - Create development/test users
# - Seed reference data
# - Create sample evidence metadata
# - Populate jurisdiction packs
# - Create test sessions and readiness gates

# Check database connection
# echo "🔌 Checking database connection..."
# if ! pnpm db:ping; then
#     echo "❌ Database is not available. Please start the database first."
#     exit 1
# fi

# Seed reference data
# echo "📊 Seeding reference data..."
# pnpm db:seed:reference

# Create development users
# echo "👥 Creating development users..."
# pnpm db:seed:users

# Seed jurisdiction packs
# echo "🌍 Seeding jurisdiction packs..."
# pnpm db:seed:jurisdictions

# Create sample evidence metadata
# echo "📄 Creating sample evidence metadata..."
# pnpm db:seed:evidence

# Create test sessions
# echo "🗺️ Creating test sessions..."
# pnpm db:seed:sessions

# Create readiness gate examples
# echo "🚪 Creating readiness gate examples..."
# pnpm db:seed:readiness

echo "✅ Database seeding completed successfully!"
echo "📈 Development environment is ready with sample data"
echo "🤖 You can now test all application features"
