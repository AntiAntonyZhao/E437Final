@echo off
REM Build script for Liquor Search Backend
REM This script requires Maven to be installed

echo ================================
echo Building Liquor Search Backend
echo ================================

cd /d "%~dp0backend"

echo Cleaning previous build...
call mvn clean

echo Compiling and packaging...
call mvn package

echo.
echo ================================
echo Build Complete!
echo ================================
echo.
echo To start the backend server, run:
echo   cd backend
echo   java -jar target\LiquorSearch-1.0-SNAPSHOT.jar
echo.

pause
