from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    database_url: str = "postgresql+asyncpg://mobility:mobility@postgres:5432/mobility"
    minio_endpoint: str = "minio:9000"
    minio_access_key: str = "mobility"
    minio_secret_key: str = "mobility-local"
    minio_bucket: str = "mobility-documents"
    mlflow_tracking_uri: str = "http://mlflow:5000"
    jwt_secret: str = "change-in-local-env"
    api_key: str = "change-in-local-env"
    llm_provider: str = "stub"


settings = Settings()
