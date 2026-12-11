@echo off
setlocal
cd /d C:\IntellectualFriend
set LOG=%TEMP%\merge-styling-to-develop.log
> "%LOG%" echo start %DATE% %TIME%

>> "%LOG%" echo.
>> "%LOG%" echo ^> git status -sb
cmd /c "git status -sb" >> "%LOG%" 2>&1
>> "%LOG%" echo exit=%ERRORLEVEL%

>> "%LOG%" echo.
>> "%LOG%" echo ^> nothing styling-related to commit; skip commit
>> "%LOG%" echo untracked only: scripts/*.cmd

>> "%LOG%" echo.
>> "%LOG%" echo ^> git push -u origin feature/styling
cmd /c "git push -u origin feature/styling" >> "%LOG%" 2>&1
>> "%LOG%" echo exit=%ERRORLEVEL%

>> "%LOG%" echo.
>> "%LOG%" echo ^> git checkout develop
cmd /c "git checkout develop" >> "%LOG%" 2>&1
>> "%LOG%" echo exit=%ERRORLEVEL%

>> "%LOG%" echo.
>> "%LOG%" echo ^> git pull origin develop
cmd /c "git pull origin develop" >> "%LOG%" 2>&1
>> "%LOG%" echo exit=%ERRORLEVEL%

>> "%LOG%" echo.
>> "%LOG%" echo ^> git merge feature/styling
cmd /c "git merge feature/styling -m \"Merge branch 'feature/styling' into develop\"" >> "%LOG%" 2>&1
>> "%LOG%" echo exit=%ERRORLEVEL%

>> "%LOG%" echo.
>> "%LOG%" echo ^> git push origin develop
cmd /c "git push origin develop" >> "%LOG%" 2>&1
>> "%LOG%" echo exit=%ERRORLEVEL%

>> "%LOG%" echo.
>> "%LOG%" echo ^> git status -sb
cmd /c "git status -sb" >> "%LOG%" 2>&1

>> "%LOG%" echo.
>> "%LOG%" echo ^> SHAs
cmd /c "git rev-parse HEAD" >> "%LOG%" 2>&1
cmd /c "git rev-parse feature/styling" >> "%LOG%" 2>&1
cmd /c "git rev-parse origin/develop" >> "%LOG%" 2>&1
cmd /c "git rev-parse origin/feature/styling" >> "%LOG%" 2>&1

>> "%LOG%" echo.
>> "%LOG%" echo ^> git log --oneline -6
cmd /c "git log --oneline -6" >> "%LOG%" 2>&1

>> "%LOG%" echo.
>> "%LOG%" echo DONE
echo LOG=%LOG%
endlocal
exit /b 0
