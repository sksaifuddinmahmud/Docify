#define MyAppName "Docify"
#define MyAppVersion "1.0"
#define MyAppPublisher "sksaifuddinmahmud"
#define MyAppURL "https://github.com/sksaifuddinmahmud/Docify"
#define MyAppExeName "Docify.exe"

[Setup]
AppId={{0CC5669A-9F2D-458B-B228-B63FA566C3B9}
AppName={#MyAppName}
AppVersion={#MyAppVersion}
AppVerName={#MyAppName} {#MyAppVersion}
AppPublisher={#MyAppPublisher}
AppPublisherURL={#MyAppURL}
AppSupportURL={#MyAppURL}
AppUpdatesURL={#MyAppURL}
DefaultDirName={autopf}\Docify
DefaultGroupName=Docify
DisableProgramGroupPage=yes
OutputDir=installer-output
OutputBaseFilename=Docify-Setup
SetupIconFile=icon.ico
Compression=lzma2
SolidCompression=yes
WizardStyle=modern
PrivilegesRequired=lowest
ArchitecturesAllowed=x64compatible
ArchitecturesInstallIn64BitMode=x64compatible
UninstallDisplayIcon={app}\{#MyAppExeName}
MinVersion=10.0
ChangesAssociations=yes

[Languages]
Name: "english"; MessagesFile: "compiler:Default.isl"

[Tasks]
Name: "desktopicon"; Description: "{cm:CreateDesktopIcon}"; GroupDescription: "{cm:AdditionalIcons}"

[Files]
Source: "dist\Docify\*"; DestDir: "{app}"; Flags: ignoreversion recursesubdirs createallsubdirs

[Icons]
Name: "{group}\Docify"; Filename: "{app}\{#MyAppExeName}"
Name: "{group}\{cm:UninstallProgram,Docify}"; Filename: "{uninstallexe}"
Name: "{autodesktop}\Docify"; Filename: "{app}\{#MyAppExeName}"; Tasks: desktopicon

[Registry]
Root: HKA; Subkey: "Software\Classes\Docify.pdf"; ValueType: string; ValueName: ""; ValueData: "PDF Document"; Flags: uninsdeletekey
Root: HKA; Subkey: "Software\Classes\Docify.pdf\DefaultIcon"; ValueType: string; ValueName: ""; ValueData: "{app}\icon.ico"
Root: HKA; Subkey: "Software\Classes\Docify.pdf\shell\open\command"; ValueType: string; ValueName: ""; ValueData: """{app}\{#MyAppExeName}"" ""%1"""
Root: HKA; Subkey: "Software\Classes\.pdf\OpenWithProgids"; ValueType: string; ValueName: "Docify.pdf"; ValueData: ""; Flags: uninsdeletevalue
Root: HKA; Subkey: "Software\Classes\Applications\{#MyAppExeName}"; Flags: uninsdeletekey
Root: HKA; Subkey: "Software\Classes\Applications\{#MyAppExeName}\shell\open\command"; ValueType: string; ValueName: ""; ValueData: """{app}\{#MyAppExeName}"" ""%1"""
Root: HKA; Subkey: "Software\Classes\Applications\{#MyAppExeName}\SupportedTypes"; ValueType: string; ValueName: ".pdf"; ValueData: ""
Root: HKA; Subkey: "Software\Docify"; Flags: uninsdeletekey
Root: HKA; Subkey: "Software\Docify\Capabilities"; ValueType: string; ValueName: "ApplicationName"; ValueData: "Docify"
Root: HKA; Subkey: "Software\Docify\Capabilities"; ValueType: string; ValueName: "ApplicationDescription"; ValueData: "Local-first PDF reader, editor and converter"
Root: HKA; Subkey: "Software\Docify\Capabilities\FileAssociations"; ValueType: string; ValueName: ".pdf"; ValueData: "Docify.pdf"
Root: HKA; Subkey: "Software\RegisteredApplications"; ValueType: string; ValueName: "Docify"; ValueData: "Software\Docify\Capabilities"; Flags: uninsdeletevalue

[Run]
Filename: "{app}\{#MyAppExeName}"; Description: "{cm:LaunchProgram,Docify}"; Flags: nowait postinstall skipifsilent
