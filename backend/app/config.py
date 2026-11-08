from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    DATABASE_URL: str = (
        "postgresql+psycopg2://app_user:dev_password_123"
        "@localhost:5432/criminal_network"
    )


settings = Settings()