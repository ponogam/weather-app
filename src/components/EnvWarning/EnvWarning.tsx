import "./EnvWarning.scss";
import { HAS_OPENAI_KEY, HAS_OPENWEATHER_KEY } from "../../config/env";

const EnvWarning = () => {
    if (HAS_OPENWEATHER_KEY && HAS_OPENAI_KEY) return null;

    return (
        <div className="env-warning">
            <strong>Demo mode</strong>
            <p>
                API keys are missing. The app is running with demo data.
            </p>
            <ul>
                {!HAS_OPENWEATHER_KEY && (
                    <li>
                        Missing <a href={"https://openweathermap.org/appid"} target={"_blank"} rel={"noreferrer"}><code>REACT_APP_OPENWEATHER_API_KEY</code></a>
                    </li>
                )}
                {!HAS_OPENAI_KEY && (
                    <li>
                        Missing <a href={"https://platform.openai.com/settings/organization/api-keys"} target={"_blank"} rel={"noreferrer"}><code>REACT_APP_OPENAI_API_KEY</code></a> (AI advice disabled)
                    </li>
                )}
            </ul>
            <p className="env-warning__hint">
                Add keys to <code>.env</code> and restart the dev server.
            </p>
        </div>
    );
};

export default EnvWarning;
