from datetime import datetime

from pydantic import BaseModel, Field, field_validator


class CreateLinkRequest(BaseModel):
    target_url: str
    custom_code: str | None = Field(
        default=None,
        description="Optional custom short code (alphanumeric and dashes only, 3-30 chars).",
        min_length=3,
        max_length=30,
        pattern=r"^[a-zA-Z0-9\-]+$",
    )
    campaign: str | None = None
    tags: list[str] = Field(default_factory=list)

    @field_validator("custom_code")
    @classmethod
    def validate_custom_code(cls, v: str | None) -> str | None:
        if v is None:
            return v
        reserved_words = {"health", "docs", "openapi.json", "metrics", "storybook", "links"}
        if v.lower() in reserved_words:
            raise ValueError(f"'{v}' is a reserved word and cannot be used as a short code.")
        return v


class UpdateLinkRequest(BaseModel):
    target_url: str
    campaign: str | None = None
    tags: list[str] = Field(default_factory=list)


class LinkResponse(BaseModel):
    id: str
    short_code: str
    short_url: str
    target_url: str
    campaign: str | None
    tags: list[str]
    created_at: datetime
    created_by: str


class ClickByDay(BaseModel):
    day: str
    count: int


class ClickByCampaign(BaseModel):
    campaign: str
    count: int


class StatsResponse(BaseModel):
    link_id: str
    total_clicks: int
    clicks_by_day: list[ClickByDay]
    clicks_by_campaign: list[ClickByCampaign]


class HealthResponse(BaseModel):
    status: str


class DeleteLinkResponse(BaseModel):
    id: str
    deleted: bool
