@echo off
REM Use system mvn if available
where mvn >nul 2>nul
IF %ERRORLEVEL%==0 (
  mvn %*
) ELSE (
  REM Fall back to Docker-based Maven image if Docker is installed
  where docker >nul 2>nul
  IF %ERRORLEVEL%==0 (
    docker run --rm -v "%cd%":/usr/src/app -w /usr/src/app maven:3.9.5-eclipse-temurin-17 mvn %*
  ) ELSE (
    echo mvn not found and docker not available. Install Maven or Docker, or run mvn directly.
    exit /b 1
  )
)
