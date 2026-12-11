@echo off
setlocal
cd /d C:\IntellectualFriend
set LOG=%TEMP%\merge-styling-finish.log
> "%LOG%" echo start %DATE% %TIME%

>> "%LOG%" echo.
>> "%LOG%" echo ^> git status -sb
git status -sb >> "%LOG%" 2>&1

>> "%LOG%" echo.
>> "%LOG%" echo ^> git branch --show-current
git branch --show-current >> "%LOG%" 2>&1

>> "%LOG%" echo.
>> "%LOG%" echo ^> git merge feature/styling
git merge feature/styling -m "Merge branch 'feature/styling' into develop" >> "%LOG%" 2>&1
>> "%LOG%" echo merge_exit=%ERRORLEVEL%

>> "%LOG%" echo.
>> "%LOG%" echo ^> git push origin develop
git push origin develop >> "%LOG%" 2>&1
>> "%LOG%" echo push_exit=%ERRORLEVEL%

>> "%LOG%" echo.
>> "%LOG%" echo ^> git status -sb
git status -sb >> "%LOG%" 2>&1

>> "%LOG%" echo.
>> "%LOG%" echo ^> SHAs
>> "%LOG%" echo HEAD:
git rev-parse HEAD >> "%LOG%" 2>&1
>> "%LOG%" echo feature/styling:
git rev-parse feature/styling >> "%LOG%" 2>&1
>> "%LOG%" echo origin/develop:
git rev-parse origin/develop >> "%LOG%" 2>&1
>> "%LOG%" echo origin/feature/styling:
git rev-parse origin/feature/styling >> "%LOG%" 2>&1

>> "%LOG%" echo.
>> "%LOG%" echo ^> git log --oneline -8
git log --oneline -8 >> "%LOG%" 2>&1

>> "%LOG%" echo.
>> "%LOG%" echo DONE
echo LOG=%LOG%
endlocal
exit /b 0
