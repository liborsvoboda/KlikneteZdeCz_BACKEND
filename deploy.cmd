
@ECHO off
@ECHO start deploying KlikneteZde.Cz API

@ECHO Move Folders
pscp.exe -P 22 -r -C -l root -pw LSvobodA1980/*-+ config/* root@kliknetezde.cz:/opt/backends/kliknetezde.cz/config/
pscp.exe -P 22 -r -C -l root -pw LSvobodA1980/*-+ controllers/* root@kliknetezde.cz:/opt/backends/kliknetezde.cz/controllers/
pscp.exe -P 22 -r -C -l root -pw LSvobodA1980/*-+ helper/* root@kliknetezde.cz:/opt/backends/kliknetezde.cz/helper/
pscp.exe -P 22 -r -C -l root -pw LSvobodA1980/*-+ middleware/* root@kliknetezde.cz:/opt/backends/kliknetezde.cz/middleware/
pscp.exe -P 22 -r -C -l root -pw LSvobodA1980/*-+ models/* root@kliknetezde.cz:/opt/backends/kliknetezde.cz/models/
pscp.exe -P 22 -r -C -l root -pw LSvobodA1980/*-+ public/* root@kliknetezde.cz:/opt/backends/kliknetezde.cz/public/
pscp.exe -P 22 -r -C -l root -pw LSvobodA1980/*-+ routes/* root@kliknetezde.cz:/opt/backends/kliknetezde.cz/routes/
pscp.exe -P 22 -r -C -l root -pw LSvobodA1980/*-+ static/* root@kliknetezde.cz:/opt/backends/kliknetezde.cz/static/

@ECHO Move Files
pscp.exe -P 22 -r -C -l root -pw LSvobodA1980/*-+ package.json root@kliknetezde.cz:/opt/backends/kliknetezde.cz/
pscp.exe -P 22 -r -C -l root -pw LSvobodA1980/*-+ PSCP.EXE root@kliknetezde.cz:/opt/backends/kliknetezde.cz/
pscp.exe -P 22 -r -C -l root -pw LSvobodA1980/*-+ deploy.cmd root@kliknetezde.cz:/opt/backends/kliknetezde.cz/
pscp.exe -P 22 -r -C -l root -pw LSvobodA1980/*-+ README.md root@kliknetezde.cz:/opt/backends/kliknetezde.cz/
pscp.exe -P 22 -r -C -l root -pw LSvobodA1980/*-+ server.js root@kliknetezde.cz:/opt/backends/kliknetezde.cz/
pscp.exe -P 22 -r -C -l root -pw LSvobodA1980/*-+ ecosystem.config.js root@kliknetezde.cz:/opt/backends/kliknetezde.cz/

@ECHO done
