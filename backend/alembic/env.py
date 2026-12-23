
from logging.config import fileConfig

from alembic import context
from sqlalchemy import engine_from_config, pool

from backend.core.config import settings
from backend.core.database import Base
from backend.models import User


# --------------------------------------------------
# Alembic Configuration
# --------------------------------------------------

config = context.config


# --------------------------------------------------
# Logging Configuration
# --------------------------------------------------

if config.config_file_name is not None:
    fileConfig(config.config_file_name)


# --------------------------------------------------
# Database Configuration
# --------------------------------------------------

config.set_main_option(
    "sqlalchemy.url",
    settings.DATABASE_URL.replace("%", "%%"),
)


# --------------------------------------------------
# SQLAlchemy Metadata
# --------------------------------------------------

target_metadata = Base.metadata


# --------------------------------------------------
# Ignore LangGraph Checkpoint Tables
# --------------------------------------------------

LANGGRAPH_TABLES = {
    "checkpoint_migrations",
    "checkpoints",
    "checkpoint_writes",
    "checkpoint_blobs",
}


def include_object(
    object,
    name,
    type_,
    reflected,
    compare_to,
):
    """
    Prevent Alembic from modifying LangGraph-managed tables.
    """

    if type_ == "table" and name in LANGGRAPH_TABLES:
        return False

    return True


# --------------------------------------------------
# Offline Migrations
# --------------------------------------------------

def run_migrations_offline() -> None:
    """Run migrations without creating an Engine."""

    context.configure(
        url=settings.DATABASE_URL,
        target_metadata=target_metadata,
        literal_binds=True,
        dialect_opts={"paramstyle": "named"},
        compare_type=True,
        include_object=include_object,
    )

    with context.begin_transaction():
        context.run_migrations()


# --------------------------------------------------
# Online Migrations
# --------------------------------------------------

def run_migrations_online() -> None:
    """Run migrations using a database connection."""

    configuration = config.get_section(
        config.config_ini_section
    )

    if configuration is None:
        raise RuntimeError(
            "Alembic configuration section not found."
        )

    connectable = engine_from_config(
        configuration,
        prefix="sqlalchemy.",
        poolclass=pool.NullPool,
    )

    try:
        with connectable.connect() as connection:

            context.configure(
                connection=connection,
                target_metadata=target_metadata,
                compare_type=True,
                include_object=include_object,
            )

            with context.begin_transaction():
                context.run_migrations()

    finally:
        connectable.dispose()


# --------------------------------------------------
# Execute Migrations
# --------------------------------------------------

if context.is_offline_mode():
    run_migrations_offline()
else:
    run_migrations_online()