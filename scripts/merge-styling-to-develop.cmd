@echo off
setlocal
cd /d C:\IntellectualFriend
set LOG=%TEMP%\merge-styling-to-develop.log
> "%LOG%" echo start

call :run "git status -sb"
call :run "git add -A"
call :run "git status -sb"

git diff --cached --quiet
if errorlevel 1 (
  call :run "git commit -m \"Refine sidebar typography, panel colors, and option ripple.\""
) else (
  >> "%LOG%" echo nothing to commit
)

call :run "git checkout feature/styling"
call :run "git push -u origin feature/styling"
call :run "git checkout develop"
call :run "git pull origin develop"
call :run "git merge feature/styling -m \"Merge branch 'feature/styling' into develop\""
call :run "git push origin develop"
call :run "git status -sb"
call :run "git log --oneline -6"

echo LOG=%LOG%
type "%LOG%"
endlocal
exit /b 0

:run
>> "%LOG%" echo.
>> "%LOG%" echo ^> %~1
cmd /c "%~1" >> "%LOG%" 2>&1
>> "%LOG%" echo exit=%ERRORLEVEL%
exit /b 0
