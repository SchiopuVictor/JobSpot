import "../styles/Notification.css"

function Notificari() {
    return (
        <div className="notification-page">
            <aside className="aside-left">
                left
            </aside>
            <div className="right-side">
                <div className="application-container">
                    <div className="aplication">
                        <label className="application-status">
                            ✔
                        </label>
                    </div>
                    <div className="middle">
                        <h2>Applayed succefuly</h2>
                        <h4>some text</h4>
                    </div>
                    <div className="top-right">
                        <button className="close-notification">
                            x
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Notificari;