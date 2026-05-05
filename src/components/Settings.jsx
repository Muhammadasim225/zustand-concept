import useSettingStore from "../store/settingStore";
function Settings(){
    const {theme,language,fontSize,notificationEnabled,setTheme,setLanguage,setFontSize,setNotificationToggled}=useSettingStore()
    return(
        <>
        <h1>Settings</h1>
        <h1>Theme:{theme}</h1>
        <h1>Language:{language}</h1>
        <h1>FontSize:{fontSize}</h1>
        <h1>NotificationEnabled:{notificationEnabled}</h1>
        <label htmlFor="theme">Theme</label>
        <select name="theme" value={theme} onChange={(e)=>setTheme(e.target.value)} id="">
            <option value="light">Light</option>
            <option value="dark">Dark</option>
        </select>
        <label htmlFor="language">Language</label>
        <select name="language" id="language" onChange={(e)=>setLanguage(e.target.value)} value={language}>
            <option value="English">English</option>
            <option value="Spanish">Spanish</option>
            <option value="Hindi">Hindi</option>
        </select>
        <label htmlFor="fontSize">Font Size</label>
        <select name="fontSize" id="fontSize" value={fontSize}>
            <option value="16">16</option>
            <option value="18">18</option>
            <option value="20">20</option>
        </select>
        <label htmlFor="notificationEnabled">Notification Enabled</label>
        <select name="notificationEnabled" id="notificationEnabled" value={notificationEnabled}>
            <option value="true">True</option>
            <option value="false">False</option>
        </select>
              <p>Current: {theme} theme, {language} language</p>



        </>
    )
}
export default Settings;